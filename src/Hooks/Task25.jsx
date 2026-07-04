import React, { useState, useEffect } from "react";

function Notification() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        setShow(false);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [show]);

  return (
    <>
      <button onClick={() => setShow(true)}>
        Show Notification
      </button>

      {show && <h3>Message Sent Successfully!</h3>}
    </>
  );
}

export default Notification;