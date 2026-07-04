import React, { useState, useEffect } from "react";

function SyncState() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    setMessage(`Hello ${name}`);
  }, [name]);

  return (
    <>
      <input
        type="text"
        onChange={(e) => setName(e.target.value)}
      />

      <h2>{message}</h2>
    </>
  );
}

export default SyncState;