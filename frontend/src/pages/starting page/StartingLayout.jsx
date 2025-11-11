
import React, { useEffect, useRef, useState } from "react";

import demo1 from "../../assets/demo1.png";
import demo2 from "../../assets/demo3.png";
import demo3 from "../../assets/demo2.png";
import { useNavigate } from "react-router-dom";

const StartingLayout = () => {
  const navigate = useNavigate()
  const containerRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slideWidth, setSlideWidth] = useState(0);
  const totalSlides = 3;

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
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center">
      {/* Slider */}
      <div
        ref={containerRef}
        className="w-full max-w-3xl overflow-hidden relative bg-primary"
      >
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${currentSlide * slideWidth}px)`,
          }}
        >
          <img
            src={demo1}
            className="w-full md:h-[300px] lg:h-[400px] object-contain flex-shrink-0"
            alt="Slide 1"
          />
          <img
            src={demo2}
            className="w-full md:h-[300px] lg:h-[400px] object-contain flex-shrink-0 pt-10"
            alt="Slide 2"
          />
          <img
            src={demo3}
            className="w-full md:h-[300px] lg:h-[400px] object-contain flex-shrink-0"
            alt="Slide 3"
          />
        </div>
      </div>

      {/* Dots */}
      <div className="flex items-center mt-5 space-x-2">
        {[...Array(totalSlides)].map((_, index) => (
          <span
            key={index}
            role="button"
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full cursor-pointer ${
              currentSlide === index ? "bg-black" : "bg-black/20"
            }`}
          ></span>
        ))}
      </div>

      <div>
        <h1 className="font-bold text-2xl text-center mt-4 text-t1 max-sm:px-5">Your Parking Solution, Simplified</h1>
        <p className="text-t2 text-center text-[13px] px-5 mt-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste molestiae temporibus at, nulla sint, placeat blanditiis porro.</p>
        <div className="w-full items-center justify-center flex px-3">
          <button onClick={()=>navigate('/main')} className="rounded-full py-3 bg-primary text-white font-medium mt-3 shadow-sm shadow-green-900 w-full md:w-[20vw] cursor-pointer">
            Get Started
          </button>
        </div>
        <span className="flex items-center justify-center gap-10 mt-3 text-[15px]">
          <p className="text-t1">Don't have an account ? </p>
          <a href="/login" className="text-blue-500 cursor-pointer hover:text-blue-400">Register</a>
        </span>
      </div>
    </div>
  );
};

export default StartingLayout;
