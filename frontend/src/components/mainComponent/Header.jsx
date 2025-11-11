import React, { useEffect, useRef, useState } from "react";
import h1 from "../../assets/header/1.png"
import h2 from "../../assets/header/2.png"
import h3 from "../../assets/header/3.png"


const Header = () => {
  const containerRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slideWidth, setSlideWidth] = useState(0);

  const slides = [
    h1, h2, h3
  ];

  // Update slide width on resize
  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setSlideWidth(containerRef.current.clientWidth);
      }
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div>
      <div className="flex flex-col items-center">
        <div
          ref={containerRef}
          className="w-full md:h-[70vh] overflow-hidden relative rounded-2xl"
        >
          <div
            style={{
              transform: `translateX(-${currentSlide * slideWidth}px)`,
            }}
            className="flex items-center transition-transform duration-500 ease-in-out"
            id="slider"
          >
            {slides.map((src, index) => (
              <img
                key={index}
                src={src}
                className="min-w-full flex-shrink-0"
                alt={`Slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Dot Indicators */}
        {/* <div className="flex items-center mt-5 space-x-2" id="dot-indicators">
          {slides.map((_, index) => (
            <span
              key={index}
              onClick={() => setCurrentSlide(index)} // click to jump
              className={`w-3 h-3 rounded-full cursor-pointer transition ${
                currentSlide === index ? "bg-black" : "bg-black/20"
              }`}
            ></span>
          ))}
        </div> */}
      </div>
    </div>
  );
};

export default Header;
