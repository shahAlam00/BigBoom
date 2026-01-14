import React, { useRef } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import Brands1 from '../assets/Brands1.png'
import Brands2 from '../assets/Brands2.png'
import Brands3 from '../assets/Brands3.png'
import Brands4 from '../assets/Brands4.png'
import Brands5 from '../assets/Brands5.png'

const brands = [
  { id: 1, img: Brands1 },
  { id: 2, img: "https://dummyimage.com/160x80/cccccc/000000&text=Great+Village" },
  { id: 3, img: Brands2 },
  { id: 4, img: Brands3 },
  { id: 5, img: Brands4 },
  { id: 6, img: Brands5 },
];

const Brands = () => {
  const sliderRef = useRef(null);

  const scroll = (dir) => {
    sliderRef.current.scrollBy({
      left: dir === "left" ? -220 : 220,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-10 md:py-20 bg-white overflow-hidden">
      {/* Brands Slider Section */}
      <div className="max-w-7xl mx-auto px-4 relative overflow-hidden mb-16">

        {/* LEFT ARROW (Hidden on mobile for better UX) */}
        <button
          onClick={() => scroll("left")}
          className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2
          w-10 h-10 items-center justify-center border rounded-full
          hover:bg-black hover:text-white transition z-10 bg-white"
        >
          <FaArrowLeft />
        </button>

        {/* SLIDER: Gap is smaller on mobile (gap-8) and original on desktop (lg:gap-16) */}
        <div
          ref={sliderRef}
          className="
            flex items-center gap-8 lg:gap-16
            overflow-x-scroll overflow-y-hidden
            no-scrollbar
            px-4 md:px-8
            snap-x
          "
        >
          {brands.map((brand) => (
            <div
              key={brand.id}
              className="flex-shrink-0 w-[120px] md:w-[160px] flex justify-center opacity-60 hover:opacity-100 transition snap-center"
            >
              <img
                src={brand.img}
                alt="brand"
                className="w-full h-auto object-contain pointer-events-none"
              />
            </div>
          ))}
        </div>

        {/* RIGHT ARROW */}
        <button
          onClick={() => scroll("right")}
          className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2
          w-10 h-10 items-center justify-center border rounded-full
          hover:bg-black hover:text-white transition z-10 bg-white"
        >
          <FaArrowRight />
        </button>
      </div>

      {/* Visit Our Store Section */}
      <section className="w-full bg-white">
        {/* Mobile: h-[500px], Desktop: md:h-[520px] */}
        <div className="relative w-full h-[550px] md:h-[520px]">

          {/* BACKGROUND IMAGE */}
          <div
            className="absolute inset-0 bg-center bg-cover"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1505693416388-ac5ce068fe85')",
            }}
          >
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/60"></div>
          </div>

          {/* CONTENT: justify-center on mobile, justify-end on desktop */}
          <div className="relative max-w-7xl mx-auto h-full px-4 flex items-center justify-center lg:justify-end">

            {/* RIGHT CARD: Same desktop size, but padding/width adjusted for mobile */}
            <div className="
              bg-white
              w-full max-w-[380px] sm:max-w-[420px]
              p-8 md:p-12
              shadow-lg
              mx-auto lg:mx-0
            ">
              <p className="text-[10px] md:text-xs font-semibold tracking-widest text-gray-500 uppercase">
                Hello Customer!
              </p>

              <h2 className="text-xl md:text-2xl font-bold mt-4">
                VISIT OUR STORE
              </h2>

              <div className="mt-6 text-sm text-gray-600 space-y-3">
                <p>21 W. 46th St., New York, United States</p>
                <p>bigboom@domain.com</p>
                <p>+84 (800) 3333 4567</p>
              </div>

              <button className="
                mt-8
                w-full sm:w-auto
                bg-orange-500
                text-white
                px-8 py-3
                text-sm font-semibold
                hover:bg-orange-600
                transition-colors
              ">
                CONTACT US
              </button>
            </div>

          </div>
        </div>
      </section>
    </section>
  );
};

export default Brands;