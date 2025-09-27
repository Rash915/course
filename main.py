# main.py
import os
import hashlib
from pathlib import Path
from typing import Optional, List
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import openai
from google.cloud import texttospeech
from markdown_it import MarkdownIt
from dotenv import load_dotenv

# Load env
load_dotenv()
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
GOOGLE_APPLICATION_CREDENTIALS = os.getenv("GOOGLE_APPLICATION_CREDENTIALS")
FRONTEND_ORIGINS = os.getenv("FRONTEND_ORIGINS", "")  # comma-separated allowed origins
CHUNK_MAX_CHARS = int(os.getenv("CHUNK_MAX_CHARS", "2500"))

if not OPENAI_API_KEY:
    raise RuntimeError("Set OPENAI_API_KEY in env or .env")

# openai and google clients
openai.api_key = OPENAI_API_KEY
tts_client = texttospeech.TextToSpeechClient()  # Google lib reads GOOGLE_APPLICATION_CREDENTIALS env var

OUT_DIR = Path("generated")
OUT_DIR.mkdir(exist_ok=True)
META_DIR = Path("meta")
META_DIR.mkdir(exist_ok=True)

app = FastAPI(title="AI Course Creator Backend")

# CORS: allow the Bolt frontend domain(s)
origins = [o.strip() for o in FRONTEND_ORIGINS.split(",") if o.strip()]
if not origins:
    origins = ["*"]  # dev fallback; in prod set the exact bolt.host domain(s)

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)

md = MarkdownIt()

class CreateCourseReq(BaseModel):
    course_id: str
    title: str
    language: str = "en"
    content_markdown: str

class LocalizeReq(BaseModel):
    course_id: str
    target_lang: str  # e.g. "hi", "es", "fr"
    voice_name: Optional[str] = None
    generate_audio: bool = True

# utils
def sha256(s: str) -> str:
    return hashlib.sha256(s.encode("utf-8")).hexdigest()

def persist_course_meta(course_id: str, meta: dict):
    p = META_DIR / f"{course_id}.json"
    import json
    p.write_text(json.dumps(meta, ensure_ascii=False, indent=2))
    return str(p)

def load_course_meta(course_id: str):
    import json
    p = META_DIR / f"{course_id}.json"
    if not p.exists():
        return None
    return json.loads(p.read_text())

def chunk_markdown(markdown: str, max_chars=CHUNK_MAX_CHARS) -> List[dict]:
    tokens = md.parse(markdown)
    chunks = []
    current_text = []
    for token in tokens:
        if token.type == "fence":
            if current_text:
                chunks.append({"type": "text", "content": "\n\n".join(current_text)})
                current_text = []
            chunks.append({"type": "code", "content": token.content})
        elif token.type == "inline":
            text = token.content.strip()
            if not text:
                continue
            if len(" ".join(current_text)) + len(text) > max_chars:
                chunks.append({"type": "text", "content": "\n\n".join(current_text)})
                current_text = [text]
            else:
                current_text.append(text)
        else:
            pass
    if current_text:
        chunks.append({"type": "text", "content": "\n\n".join(current_text)})
    return chunks

def translate_chunk_openai(chunk_text: str, target_lang: str, source_lang: str = "en") -> str:
    system_prompt = (
        "You are a high-quality translator. When given markdown text, translate the prose to the "
        "target language while preserving code blocks, inline code, tables, and markdown formatting. "
        "Do not translate code blocks."
    )
    user_prompt = f"Translate the following markdown/prose into {target_lang}:\n\n\n{chunk_text}\n"
    try:
        resp = openai.ChatCompletion.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt},
            ],
            temperature=0.1,
            max_tokens=4000,
        )
        translated = resp.choices[0].message.content.strip()
        return translated
    except Exception as e:
        raise RuntimeError(f"OpenAI translation error: {e}")

def synthesize_text_google(text: str, target_lang: str, voice_name: Optional[str] = None) -> bytes:
    lang_map = {
        "en": "en-US",
        "hi": "hi-IN",
        "es": "es-ES",
        "fr": "fr-FR",
        "de": "de-DE",
    }
    short = target_lang.split("-")[0]
    language_code = lang_map.get(short, f"{target_lang}")
    synthesis_input = texttospeech.SynthesisInput(text=text)
    voice = texttospeech.VoiceSelectionParams(language_code=language_code, name=voice_name)
    audio_config = texttospeech.AudioConfig(audio_encoding=texttospeech.AudioEncoding.MP3)
    try:
        response = tts_client.synthesize_speech(input=synthesis_input, voice=voice, audio_config=audio_config)
        return response.audio_content
    except Exception as e:
        raise RuntimeError(f"Google TTS failed: {e}")

# Endpoints
@app.post("/create_course")
def create_course(req: CreateCourseReq):
    out_md = OUT_DIR / f"{req.course_id}_canonical.md"
    out_md.write_text(req.content_markdown, encoding="utf-8")
    meta = {
        "course_id": req.course_id,
        "title": req.title,
        "language": req.language,
        "canonical_path": str(out_md),
    }
    persist_course_meta(req.course_id, meta)
    return {"ok": True, "course_id": req.course_id, "path": str(out_md)}

@app.post("/generate_localized")
def generate_localized(req: LocalizeReq):
    meta = load_course_meta(req.course_id)
    if not meta:
        raise HTTPException(status_code=404, detail="Course not found")
    canonical = Path(meta["canonical_path"]).read_text(encoding="utf-8")
    key_hash = sha256(canonical + req.target_lang)
    cached_md = OUT_DIR / f"{req.course_id}{req.target_lang}{key_hash}.md"
    cached_audio = OUT_DIR / f"{req.course_id}{req.target_lang}{key_hash}.mp3"
    if cached_md.exists():
        return {
            "ok": True,
            "translated_markdown_path": str(cached_md),
            "audio_path": str(cached_audio) if cached_audio.exists() else None,
            "cached": True
        }
    # chunk
    chunks = chunk_markdown(canonical)
    translated_chunks = []
    for ch in chunks:
        if ch["type"] == "code":
            # keep code fences verbatim
            translated_chunks.append("" + ch["content"] + "")
            continue
        translated = translate_chunk_openai(ch["content"], req.target_lang, source_lang=meta["language"])
        translated_chunks.append(translated)
    translated_markdown = "\n\n".join(translated_chunks)
    cached_md.write_text(translated_markdown, encoding="utf-8")
    audio_path = None
    if req.generate_audio:
        # produce per-chunk audio and concatenate (simple concatenation can work for dev)
        audio_bytes = b""
        for part in translated_chunks:
            if part.strip().startswith("```"):
                continue
            if not part.strip():
                continue
            try:
                audio_chunk = synthesize_text_google(part, req.target_lang, req.voice_name)
                audio_bytes += audio_chunk
            except Exception as e:
                raise HTTPException(status_code=500, detail=f"TTS failed for a chunk: {e}")
        cached_audio.write_bytes(audio_bytes)
        audio_path = str(cached_audio)
    return {
        "ok": True,
        "translated_markdown_path": str(cached_md),
        "audio_path": audio_path,
        "cached": False
    }

if _name_ == "_main_":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000)