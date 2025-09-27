import React,  { useState } from 'react';
import { BookOpen, Brain, Download, Languages, Users, CheckCircle, ArrowRight, Lightbulb, FileText, Presentation, Video, BookText } from 'lucide-react';

interface CourseOutline {
  title: string;
  description: string;
  modules: Module[];
  duration: string;
  difficulty: string;
}

interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
  quiz: Quiz;
}

interface Lesson {
  id: string;
  title: string;
  content: string;
  duration: string;
}

interface Quiz {
  questions: Question[];
}

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

type Step = 'input' | 'outline' | 'format' | 'review' | 'translate' | 'download';
type Format = 'pdf' | 'ppt' | 'microlessons' | 'video-script';

function App() {
  const [currentStep, setCurrentStep] = useState<Step>('input');
  const [topic, setTopic] = useState('');
  const [courseOutline, setCourseOutline] = useState<CourseOutline | null>(null);
  const [selectedFormat, setSelectedFormat] = useState<Format>('pdf');
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [isGenerating, setIsGenerating] = useState(false);
  const [reviewApproved, setReviewApproved] = useState(false);

  const generateCourseOutline = async () => {
    if (!topic.trim()) return;
    
    setIsGenerating(true);
    
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 2000));


    
    const mockOutline: CourseOutline = {
      title: 'Complete ${topic} Course',
      description: `A comprehensive course covering all aspects of ${topic} from beginner to advanced level`,
      duration: '4-6 weeks',
      difficulty:'Beginner to Advanced',
      modules: [
        {
          id: '1',
          title: Introduction to ${topic},
          lessons: [
            { id: '1-1', title: `What is ${topic}?`, content: 'Understanding the fundamentals...', duration: '15 min' },
            { id: '1-2', title: 'History and Evolution', content: 'Historical context and development...', duration: '20 min' },
            { id: '1-3', title: 'Key Concepts', content: 'Core principles and terminology...', duration: '25 min' }
          ],
          quiz: {
            questions: [
              {
                id: 'q1',
                question: `What is the main purpose of ${topic}?`,
                options: ['Option A', 'Option B', 'Option C', 'Option D'],
                correctAnswer: 0
              }
            ]
          }
        },
        {
          id: '2',
          title: Core Principles of ${topic},
          lessons: [
            { id: '2-1', title: 'Fundamental Principles', content: 'Deep dive into core concepts...', duration: '30 min' },
            { id: '2-2', title: 'Best Practices', content: 'Industry standards and guidelines...', duration: '35 min' },
            { id: '2-3', title: 'Common Pitfalls', content: 'What to avoid and troubleshooting...', duration: '20 min' }
          ],
          quiz: {
            questions: [
              {
                id: 'q2',
                question: Which principle is most important in ${topic}?,
                options: ['Principle A', 'Principle B', 'Principle C', 'Principle D'],
                correctAnswer: 1
              }
            ]
          }
        },
        {
          id: '3',
          title: Advanced ${topic} Techniques,
          lessons: [
            { id: '3-1', title: 'Advanced Strategies', content: 'Professional-level techniques...', duration: '45 min' },
            { id: '3-2', title: 'Real-world Applications', content: 'Case studies and examples...', duration: '40 min' },
            { id: '3-3', title: 'Future Trends', content: 'Emerging developments...', duration: '30 min' }
          ],
          quiz: {
            questions: [
              {
                id: 'q3',
                question: What is the most advanced technique in ${topic}?,
                options: ['Technique A', 'Technique B', 'Technique C', 'Technique D'],
                correctAnswer: 2
              }
            ]
          }
        }
      ]
    };
    
    setCourseOutline(mockOutline);
    setIsGenerating(false);
    setCurrentStep('outline');
  };

  const formatOptions = [
    { id: 'pdf', name: 'PDF Document', icon: FileText, description: 'Complete course as downloadable PDF' },
    { id: 'ppt', name: 'PowerPoint', icon: Presentation, description: 'Interactive presentation slides' },
    { id: 'microlessons', name: 'Micro-lessons', icon: BookText, description: 'Bite-sized learning modules' },
    { id: 'video-script', name: 'Video Script', icon: Video, description: 'Ready-to-record video content' }
  ];

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
    { code: 'it', name: 'Italian' },
    { code: 'pt', name: 'Portuguese' },
    { code: 'ru', name: 'Russian' },
    { code: 'zh', name: 'Chinese' },
    { code: 'ja', name: 'Japanese' },
    { code: 'ko', name: 'Korean' }
  ];

  const stepProgress = {
    input: 0,
    outline: 20,
    format: 40,
    review: 60,
    translate: 80,
    download: 100
  };

  const renderInput = () => (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
          <Lightbulb className="h-8 w-8 text-blue-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">What would you like to learn?</h2>
        <p className="text-gray-600">Enter any topic and our AI will create a comprehensive course outline for you</p>
      </div>

      <form onSubmit = {(e) => { e.preventDefault(); generateCourseOutline();}} className = "space-y-4">
        <div>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., Digital Marketing, Python Programming, Graphic Design..."
            className="w-full px-6 py-4 text-lg border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
           
        />
        </div>
        
        
        <button
          type = "submit"
          disabled={!topic.trim() || isGenerating}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-purple-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center space-x-2"
        >
          {isGenerating ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Generating Course...</span>
            </>
          ) : (
            <>
              <Brain className="h-5 w-5" />
              <span>Generate Course Outline</span>
              <ArrowRight className="h-5 w-5" />
            </>
          )}
        </button>
      
      </form>
    </div>
    
  );

  const renderOutline = () => (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Course Outline Generated!</h2>
        <p className="text-gray-600">Review your personalized course structure</p>
      </div>

      {courseOutline && (
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="border-b border-gray-200 pb-6 mb-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{courseOutline.title}</h3>
            <p className="text-gray-600 mb-4">{courseOutline.description}</p>
            <div className="flex flex-wrap gap-4 text-sm">
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                Duration: {courseOutline.duration}
              </span>
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full">
                Level: {courseOutline.difficulty}
              </span>
              <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full">
                {courseOutline.modules.length} Modules
              </span>
            </div>
          </div>

          <div className="space-y-6">
            {courseOutline.modules.map((module, index) => (
              <div key={module.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
                <h4 className="text-xl font-semibold text-gray-900 mb-4">
                  Module {index + 1}: {module.title}
                </h4>
                
                <div className="space-y-3 mb-4">
                  {module.lessons.map((lesson) => (
                    <div key={lesson.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <BookOpen className="h-4 w-4 text-blue-600" />
                        <span className="font-medium text-gray-900">{lesson.title}</span>
                      </div>
                      <span className="text-sm text-gray-500">{lesson.duration}</span>
                    </div>
                  ))}
                </div>
                
                <div className="bg-yellow-50 p-3 rounded-lg flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-yellow-600" />
                  <span className="text-sm font-medium text-yellow-800">
                    Quiz: {module.quiz.questions.length} question(s)
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex justify-between">
        <button
          onClick={() => setCurrentStep('input')}
          className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
        >
          Back to Edit
        </button>
        <button
          onClick={() => setCurrentStep('format')}
          className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center space-x-2"
        >
          <span>Choose Format</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );

  const renderFormat = () => (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Choose Your Format</h2>
        <p className="text-gray-600">Select how you'd like to receive your course content</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {formatOptions.map((format) => {
          const Icon = format.icon;
          const isSelected = selectedFormat === format.id;
          
          return (
            <button
              key={format.id}
              onClick={() => setSelectedFormat(format.id as Format)}
              className={`p-6 rounded-2xl border-2 transition-all duration-200 text-left ${
                isSelected
                  ? 'border-blue-500 bg-blue-50 shadow-lg transform scale-105'
                  : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
              }`}
            >
              <div className="flex items-start space-x-4">
                <div className={p-3 rounded-lg ${isSelected ? 'bg-blue-100' : 'bg-gray-100'}}>
                  <Icon className={h-6 w-6 ${isSelected ? 'text-blue-600' : 'text-gray-600'}} />
                </div>
                <div className="flex-1">
                  <h3 className={text-lg font-semibold mb-2 ${isSelected ? 'text-blue-900' : 'text-gray-900'}}>
                    {format.name}
                  </h3>
                  <p className={text-sm ${isSelected ? 'text-blue-700' : 'text-gray-600'}}>
                    {format.description}
                  </p>
                </div>
                {isSelected && (
                  <CheckCircle className="h-6 w-6 text-blue-600" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex justify-between">
        <button
          onClick={() => setCurrentStep('outline')}
          className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
        >
          Back to Outline
        </button>
        <button
          onClick={() => setCurrentStep('review')}
          className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center space-x-2"
        >
          <span>Continue to Review</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );

  const renderReview = () => (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Human Review Process</h2>
        <p className="text-gray-600">Our expert trainers will review and refine your course content</p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
            <Users className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900">Expert Trainer Review</h3>
            <p className="text-gray-600">Professional educators ensure quality and accuracy</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="text-center p-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Content Accuracy</h4>
            <p className="text-sm text-gray-600">Verify facts and correct information</p>
          </div>
          
          <div className="text-center p-4">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <BookOpen className="h-8 w-8 text-blue-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Pedagogical Review</h4>
            <p className="text-sm text-gray-600">Ensure effective learning structure</p>
          </div>
          
          <div className="text-center p-4">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Brain className="h-8 w-8 text-purple-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Enhancement</h4>
            <p className="text-sm text-gray-600">Add examples and improvements</p>
          </div>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <div className="flex items-center space-x-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-yellow-600"></div>
            <span className="font-medium text-yellow-800">
              {reviewApproved ? 'Review completed successfully!' : 'Review in progress...'}
            </span>
          </div>
        </div>

        <button
          onClick={() => setReviewApproved(true)}
          disabled={reviewApproved}
          className="w-full bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
        >
          {reviewApproved ? 'Review Approved ✓' : 'Simulate Review Approval'}
        </button>
      </div>

      <div className="flex justify-between">
        <button
          onClick={() => setCurrentStep('format')}
          className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
        >
          Back to Format
        </button>
        <button
          onClick={() => setCurrentStep('translate')}
          disabled={!reviewApproved}
          className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center space-x-2"
        >
          <span>Choose Language</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );

  const renderTranslate = () => (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Choose Your Language</h2>
        <p className="text-gray-600">Translate your course into any language</p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
            <Languages className="h-6 w-6 text-purple-600" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900">AI Translation</h3>
            <p className="text-gray-600">Professional-grade translation powered by AI</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-3">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setSelectedLanguage(lang.code)}
              className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                selectedLanguage === lang.code
                  ? 'border-purple-500 bg-purple-50 text-purple-900'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <div className="text-center">
                <div className="font-semibold">{lang.name}</div>
                <div className="text-sm text-gray-600">{lang.code.toUpperCase()}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-between">
        <button
          onClick={() => setCurrentStep('review')}
          className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
        >
          Back to Review
        </button>
        <button
          onClick={() => setCurrentStep('download')}
          className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center space-x-2"
        >
          <span>Generate & Download</span>
          <Download className="h-4 w-4" />
        </button>
      </div>
    </div>
  );

  const renderDownload = () => (
    <div className="max-w-3xl mx-auto text-center">
      <div className="mb-8">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="h-10 w-10 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Course Ready!</h2>
        <p className="text-gray-600">Your personalized course has been generated and is ready for download</p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="grid md:grid-cols-2 gap-6 mb-6 text-left">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Course Details</h4>
            <ul className="space-y-1 text-sm text-gray-600">
              <li>Topic: {topic}</li>
              <li>Format: {formatOptions.find(f => f.id === selectedFormat)?.name}</li>
              <li>Language: {languages.find(l => l.code === selectedLanguage)?.name}</li>
              <li>Modules: {courseOutline?.modules.length}</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">What's Included</h4>
            <ul className="space-y-1 text-sm text-gray-600">
              <li>• Complete course content</li>
              <li>• Interactive quizzes</li>
              <li>• Professional formatting</li>
              <li>• Expert-reviewed material</li>
            </ul>
          </div>
        </div>

        <button
          onClick={() => {
            // Simulate download
            const filename = ${topic.replace(/\s+/g, '-').toLowerCase()}-course.${selectedFormat};
            alert(Downloading: ${filename});
          }}
          className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-4 px-8 rounded-xl font-semibold text-lg hover:from-green-700 hover:to-blue-700 transition-all duration-200 flex items-center justify-center space-x-2"
        >
          <Download className="h-5 w-5" />
          <span>Download Course</span>
        </button>
      </div>

      <button
        onClick={() => {
          setCurrentStep('input');
          setTopic('');
          setCourseOutline(null);
          setSelectedFormat('pdf');
          setSelectedLanguage('en');
          setReviewApproved(false);
        }}
        className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
      >
        Create Another Course
      </button>
    </div>
  );

  const steps = [
    { id: 'input', name: 'Topic Input', component: renderInput },
    { id: 'outline', name: 'Course Outline', component: renderOutline },
    { id: 'format', name: 'Format Selection', component: renderFormat },
    { id: 'review', name: 'Human Review', component: renderReview },
    { id: 'translate', name: 'Translation', component: renderTranslate },
    { id: 'download', name: 'Download', component: renderDownload }
  ];

  const currentStepIndex = steps.findIndex(step => step.id === currentStep);
  const CurrentStepComponent = steps[currentStepIndex].component;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  AI Course Creator
                </h1>
                <p className="text-sm text-gray-600">Transform any topic into a complete course</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between mb-2">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                  index <= currentStepIndex
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-400'
                }`}>
                  {index < currentStepIndex ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : (
                    index + 1
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-12 h-1 mx-2 rounded ${
                    index < currentStepIndex ? 'bg-blue-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-600">
            {steps.map(step => (
              <span key={step.id} className="text-center">{step.name}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <CurrentStepComponent />
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-100 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-600">
            <p>© 2025 AI Course Creator. Transform learning with intelligent course generation.</p>
          </div>
        </div>
      </footer>
    </div>
  );

}

export default App;