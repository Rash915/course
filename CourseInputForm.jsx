import React, { useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  return (
    <div>
      <input
        type="text"
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Type here"
      />
      <p>Current: {name}</p>
    </div>
  );
}
