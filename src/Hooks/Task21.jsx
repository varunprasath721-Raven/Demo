import React, { useState, useEffect } from "react";

function AutoSave() {
  const [text, setText] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      localStorage.setItem("data", text);
      console.log("Auto Saved");
    }, 2000);

    return () => clearInterval(timer);
  }, [text]);

  return (
    <input
      type="text"
      value={text}
      onChange={(e) => setText(e.target.value)}
      placeholder="Type something"
    />
  );
}

export default AutoSave;