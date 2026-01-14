import React, { useRef } from 'react'
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import Bedroom from '../assets/Bedroom.png'
import Bathroom from '../assets/Bathroom.png'
import Kitchen from '../assets/Kitchen.png'
import Livroom from '../assets/Livroom.png'
import Office from '../assets/Office.png'
import Lighting from '../assets/Lighting.png'
import Interior from '../assets/Interior.png'

function Testimonials() {
  const sliderRef = useRef(null);

  const scrollRight = () => {
    sliderRef.current.scrollBy({
      left: 300,
      behavior: "smooth",
    });
  };

  const scrollLeft = () => {
    sliderRef.current.scrollBy({
      left: -300,
      behavior: "smooth",
    });
  };

  const categories = [
    { img: Bedroom, name: "BEDROOM" },
    { img: Interior, name: "INTERIOR" },
    { img: Kitchen, name: "KITCHEN" },
    { img: Bathroom, name: "BATHROOM" },
    { img: Lighting, name: "LIGHTING" },
    { img: Office, name: "OFFICE" },
    { img: Livroom, name: "LIVING ROOM" },
  ];

  return (
    /* Desktop: w-400, mx-auto, my-25 (Same as your original)
       Mobile: w-full, mx-0, my-10 (For responsiveness) */
    <div className="relative my-10 lg:my-25 w-full lg:w-[1400px] overflow-hidden mx-auto px-4 lg:px-0">
      
      {/* LEFT ARROW (Desktop pe position same, Mobile pe hide ya adjust) */}
      <button
        onClick={scrollLeft}
        className="absolute left-2 lg:left-4 top-1/2 -translate-y-1/2 bg-white p-3 shadow hover:bg-orange-500 z-10 transition"
      >
        <FaArrowLeft />
      </button>

      {/* RIGHT ARROW */}
      <button
        onClick={scrollRight}
        className="absolute right-2 lg:right-4 top-1/2 -translate-y-1/2 bg-orange-500 text-white p-3 shadow hover:bg-black z-10 transition"
      >
        <FaArrowRight />
      </button>

      {/* SLIDER Container */}
      <div
        ref={sliderRef}
        className="flex gap-4 lg:gap-10 w-full overflow-x-auto overflow-y-hidden scroll-smooth no-scrollbar snap-x lg:snap-none"
      >
        {/* Array map use kar raha hoon taaki code lamba na ho, look wahi rahega */}
        {categories.map((cat, index) => (
          <div 
            key={index} 
            className="bg-amber-100 w-[160px] md:w-[200px] lg:w-50 h-60 shrink-0 snap-center"
          >
            <div className="flex justify-center items-center flex-col h-full gap-6 lg:gap-10">
              <img 
                src={cat.img} 
                alt={cat.name} 
                className="pt-5 w-20 md:w-28 lg:w-auto transition-transform duration-300 hover:-translate-y-2" 
              />
              <h2 className="font-semibold text-xs lg:text-base lg:pt-12 uppercase">{cat.name}</h2>
            </div>
          </div>
        ))}

        {/* Agar aapko wahi repeat [1,2] wala logic chahiye toh wo bhi rakh sakte ho, 
            par map zyada clean hai. Desktop par 'lg:w-50' wahi size dega jo pehle tha. */}
      </div>
    </div>
  );
}

export default Testimonials;