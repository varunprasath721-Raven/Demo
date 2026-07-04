import React, { useState } from "react";

function img() {
  const images = [
    "gojo-satoru-anime-character-1.png",
    "anime-125-1.png",
    "anime-195.png"
  ];

  const [index, setIndex] = useState(0);

  const nextImage = () => {
    setIndex((index + 1) % images.length);
  };

  const previousImage = () => {
    setIndex((index - 1) % images.length);
  };

  return (
    <div>
      <h2>Image Slider</h2>

      <img
        src={images[index]}
        alt="slider"
        width="300"
        height="200"
      />

      <br /><br />

      <button onClick={previousImage}>
        Previous
      </button>

      <button onClick={nextImage}>
        Next
      </button>
    </div>
  );
}

export default img;