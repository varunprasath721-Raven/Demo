import React, { useState } from "react";

function box() {
  const [selectedLanguages, setSelectedLanguages] = useState([]);

  const handleCheckbox = (e) => {
    const value = e.target.value;

    if (e.target.checked) {
      setSelectedLanguages([...selectedLanguages, value]);
    } else {
      setSelectedLanguages(
        selectedLanguages.filter((lang) => lang !== value)
      );
    }
  };
 
  return (
    <div>
      <h2>Select Languages</h2>

      <input
        type="checkbox"
        value="Java"
        onChange={handleCheckbox}
      />
      Java
      <br />

      <input
        type="checkbox"
        value="Python"
        onChange={handleCheckbox}
      />
      Python
      <br />

      <input
        type="checkbox"
        value="JavaScript"
        onChange={handleCheckbox}
      />
      JavaScript
      <br />

      <input
        type="checkbox"
        value="C++"
        onChange={handleCheckbox}
      />
      C++
      <br />

      <h3>You selected:</h3>
      <p>{selectedLanguages.join(", ")}</p>
    </div>
  );
}

export default box;