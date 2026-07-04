import React, { useState, useEffect } from "react";

function InactiveUser() {
  const [inactive, setInactive] = useState(false);

  useEffect(() => {
    let timer;

    const resetTimer = () => {
      clearTimeout(timer);

      setInactive(false);

      timer = setTimeout(() => {
        setInactive(true);
      }, 5000);
    };

    window.addEventListener("mousemove", resetTimer);
    window.addEventListener("keypress", resetTimer);

    resetTimer();

    return () => {
      clearTimeout(timer);
      window.removeEventListener("mousemove", resetTimer);
      window.removeEventListener("keypress", resetTimer);
    };
  }, []);

  return (
    <div>
      <h2>User Activity Tracker</h2>
      {inactive && (
        <p style={{ color: "red" }}>
          You have been inactive for 5 seconds!
        </p>
      )}
    </div>
  );
}

export default InactiveUser;