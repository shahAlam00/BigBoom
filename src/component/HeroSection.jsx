import React, { useState } from 'react';
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import Image1 from '../assets/Slider1.jpg';
import Image2 from '../assets/Slider2.jpg';
import Image3 from '../assets/Slider3.jpg';

const slides = [
  Image1,
  Image2,
  Image3
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  return (
    /* Responsive Container: 
       Mobile: mx-0 (Full width), h-[50vh]
       Desktop: lg:mx-30, lg:h-[85vh] (Tera original) */
    <div className="relative mx-0 lg:mx-30 h-[50vh] md:h-[70vh] lg:h-[85vh] overflow-hidden group transition-all">
      
      {/* Slides */}
      {slides.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={img}
            alt="slide"
            className="w-full h-full lg:pt-5 object-cover"
          />

          {/* Screenshot Style Content Overlay (Mobile par automatically scale hoga) */}
          <div className={`absolute inset-0 flex flex-col justify-center px-10 md:px-20 text-white transition-all duration-1000 ${index === current ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <p className="text-[10px] md:text-sm uppercase tracking-[0.4em] mb-2">Future Living Space</p>
            <h2 className="text-2xl md:text-5xl lg:text-6xl font-light leading-tight mb-6">
              WOOD MINIMALIST <br /> 
              <span className="font-bold">CHAIR DESIGN</span>
            </h2>
            <button className="w-max border-b-2 border-white pb-1 text-xs md:text-sm font-bold hover:text-orange-500 hover:border-orange-500 transition-all uppercase">
              Shop Now
            </button>
          </div>
        </div>
      ))}

      {/* Left Button (Hidden on Mobile as per SS, visible from md up) */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 bg-white p-3 md:p-4 hover:bg-orange-500 transition hidden md:block opacity-0 group-hover:opacity-100"
      >
        <FaArrowLeft className="text-black hover:text-white" size={24} />
      </button>

      {/* Right Button (Hidden on Mobile, visible from md up) */}
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 bg-orange-500 p-3 md:p-4 hover:bg-black transition hidden md:block opacity-0 group-hover:opacity-100"
      >
        <FaArrowRight className="text-white" size={24} />
      </button>

      {/* Mobile Indicators (Dots) - Ye SS wala touch dega */}
      <div className="absolute bottom-4 w-full flex justify-center gap-2 md:hidden">
        {slides.map((_, i) => (
          <div 
            key={i} 
            className={`h-1 w-6 transition-all ${current === i ? "bg-orange-500" : "bg-white/40"}`}
          />
        ))}
      </div>

    </div>
  );
};

export default HeroSlider;