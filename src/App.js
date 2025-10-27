import React, { useState } from "react";
import "./App.css";

function App() {
  const [tab, setTab] = useState("about");

  const [images, setImages] = useState([
    "https://images.unsplash.com/photo-1503264116251-35a269479413?w=400&h=250",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=250",
    "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=250",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=250",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=250",
    "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=250",
  ]);

  const [currentIndex, setCurrentIndex] = useState(0);

  // Move one image forward
  const nextSet = () => {
    if (currentIndex + 1 < images.length - 2) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0); // Loop back
    }
  };

  // Move one image backward
  const prevSet = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else {
      setCurrentIndex(images.length - 3); // Go to last 3
    }
  };

  // Add new image
  const addImage = () => {
    const url = prompt("Enter image URL:");
    if (url && url.trim() !== "") {
      setImages((prev) => [...prev, url]);
      alert("Image added! Click the arrows to see it.");
    }
  };

  return (
    <div className="app">
      <div className="left"></div>

      <div className="right">
        {/* Tabs Section */}
        <div className="card">
          <div className="tabs">
            <button
              onClick={() => setTab("about")}
              className={tab === "about" ? "active" : ""}
            >
              About Me
            </button>
            <button
              onClick={() => setTab("exp")}
              className={tab === "exp" ? "active" : ""}
            >
              Experiences
            </button>
            <button
              onClick={() => setTab("rec")}
              className={tab === "rec" ? "active" : ""}
            >
              Recommended
            </button>
          </div>

          <div className="content">
            {tab === "about" && (
              <p>
                Hello! I'm Dave, your sales rep from Salesforce. I've been
                working here for 3 years and love helping customers grow their
                businesses.
              </p>
            )}
            {tab === "exp" && (
              <ul>
                <li>Salesforce Certified Professional</li>
                <li>5 years of experience in sales</li>
                <li>Strong client relationship management</li>
              </ul>
            )}
            {tab === "rec" && (
              <p>
                Dave is an excellent professional — friendly, efficient, and
                always helpful. Highly recommended by his clients!
              </p>
            )}
          </div>
        </div>

        {/* Gallery Section */}
        <div className="card gallery-card">
          <div className="gallery-header">
            <h3>Gallery</h3>
            <button onClick={addImage}>+ Add Image</button>
          </div>

          <div className="gallery-container">
            <button className="arrow left" onClick={prevSet}>
              &#8592;
            </button>

            <div className="gallery-row">
              {images
                .slice(currentIndex, currentIndex + 3)
                .map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt="Gallery"
                    className="gallery-image"
                  />
                ))}
            </div>

            <button className="arrow right" onClick={nextSet}>
              &#8594;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
