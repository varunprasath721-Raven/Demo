import { useState } from "react";
function Data() {
  const [text, setText] = useState();

  return (
    <div>
      <h2>Input to Paragraph</h2>

      <input
        type="text"
        placeholder="Enter text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <p>{text}</p>
    </div>
  );
}

export default Data