import React, { useRef, useState, useEffect } from "react";
import "./App.css";

function App() {
  const [showMessage, setShowMessage] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [typingDone, setTypingDone] = useState(false);
  const [currentMedia, setCurrentMedia] = useState(0);
  const [videoFinished, setVideoFinished] = useState(false);
  const audioRef = useRef(null);

  const fullMessage =
    "Happy Birthday, Sudeeshuuuu 💖\nYou make my world brighter every day ✨";

  const wishParagraph =
    "Wishing you the happiest birthday 💖 May this year bring you endless success, pure happiness, and all the beautiful moments your heart deserves. I hope every dream you carry turns into reality and every step you take leads you closer to something amazing. I’m so grateful to walk this journey with you — today and always. May your life be filled with laughter, love, and countless reasons to smile. 🎉✨";

  const backgroundMedia = [
    { type: "video", src: "/video1.mp4" },
    { type: "image", src: "/photo1.jpg" },
  ];

  const startSurprise = () => {
    setShowMessage(true);
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
    }
  };

  // ✅ Typewriter Effect
  useEffect(() => {
    if (!showMessage) return;

    let index = 0;
    const interval = setInterval(() => {
      setTypedText(fullMessage.slice(0, index + 1));
      index++;

      if (index === fullMessage.length) {
        clearInterval(interval);
        setTypingDone(true);
      }
    }, 70);

    return () => clearInterval(interval);
  }, [showMessage]);

  // ✅ After video finishes → move to first image
  const handleVideoEnd = () => {
    setVideoFinished(true);
    setCurrentMedia(1); // move to first image
  };

  // ✅ Start image slideshow ONLY after video finishes
  useEffect(() => {
    if (!videoFinished) return;

    const mediaInterval = setInterval(() => {
      setCurrentMedia((prev) =>
        prev + 1 >= backgroundMedia.length ? 1 : prev + 1
      );
    }, 8000);

    return () => clearInterval(mediaInterval);
  }, [videoFinished, backgroundMedia.length]); // ✅ fixed: added backgroundMedia.length

  return (
    <div className="container">
      {/* Background Media */}
      {showMessage &&
        (backgroundMedia[currentMedia].type === "video" ? (
          <video
            key={currentMedia}
            autoPlay
            muted
            onEnded={handleVideoEnd}
            className="background-media blurred-video"
          >
            <source
              src={backgroundMedia[currentMedia].src}
              type="video/mp4"
            />
          </video>
        ) : (
          <img
            key={currentMedia}
            src={backgroundMedia[currentMedia].src}
            alt="memory"
            className="background-media"
          />
        ))}

      <div className="overlay"></div>

      <div className="card">
        {!showMessage && (
          <>
            <h1>Click to Open Your Birthday Surprise 🎁</h1>
            <button onClick={startSurprise}>Open Surprise</button>
          </>
        )}

        {showMessage && (
          <div className="message">
            <div className="glow">
              {typedText.split("\n").map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>

            {typingDone && <p className="wish">{wishParagraph}</p>}
          </div>
        )}
      </div>

      {/* Floating Hearts */}
      {showMessage && (
        <div className="hearts-container">
          {Array.from({ length: 25 }).map((_, i) => (
            <div
              key={i}
              className="heart"
              style={{
                left: Math.random() * 100 + "%",
                animationDuration: 4 + Math.random() * 4 + "s",
                animationDelay: Math.random() * 5 + "s",
              }}
            ></div>
          ))}
        </div>
      )}

      <audio ref={audioRef} src="/music.mp3" loop />
    </div>
  );
}

export default App;