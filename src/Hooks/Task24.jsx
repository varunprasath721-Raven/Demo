import React, { useEffect } from "react";

function KeyPress() {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Enter") {
        alert("Enter Pressed");
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  return <h2>Press Enter Key</h2>;
}

export default KeyPress;