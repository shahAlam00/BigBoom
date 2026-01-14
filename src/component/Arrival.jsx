import { useRef } from "react";
import React from "react";
import Arrival1 from '../assets/Arrival1.jpg'
import Arrival2 from '../assets/Arrival2.jpg'
import Arrival3 from '../assets/Arrival3.jpg'
import Arrival4 from '../assets/Arrival4.jpg'
import Arrival5 from '../assets/Arrival5.jpg'
import Arrival6 from '../assets/Arrival6.jpg'

import {
  FaShoppingCart,
  FaEye,
  FaHeart,
  FaSyncAlt,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

const products = [
  {
    id: 1,
    name: "Aenean vulputate eleif",
    price: "$54.00",
    image: Arrival1
  },
  {
    id: 2,
    name: "Dicta vidisse inermis",
    price: "$56.00",
    image: Arrival2
  },
  {
    id: 3,
    name: "Chicken hamburger cupi",
    price: "$60.00",
    image: Arrival3
  },
  {
    id: 4,
    name: "Baltip nullaelit frankfu",
    price: "$65.00",
    image: Arrival4
  },
  {
    id: 5,
    name: "Modern Chair",
    price: "$72.00",
    image: Arrival5
  },
  {
    id: 5,
    name: "Viris doming quiea",
    price: "$76.00",
    image: Arrival6
  },
];

const NewArrivals = () => {
  const sliderRef = useRef(null);

  const scroll = (direction) => {
    sliderRef.current.scrollBy({
      left: direction === "left" ? -350 : 350,
      behavior: "smooth",
    });
  };

  return (
    <section className="max-w-400 mx-auto px-4 py-16 relative">
      {/* Heading */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold">NEW ARRIVALS</h2>
        <p className="text-gray-400 text-sm mt-2">
          SHOP THE NEW SELECTION OF NEW ARRIVALS AT OUR STORE.
        </p>
      </div>

      {/* Arrows */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-1 w-10 h-10 bg-white shadow hover:bg-black hover:text-white transition"
      >
        <FaChevronLeft className="mx-auto" />
      </button>

      <button
        onClick={() => scroll("right")}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-1 w-10 h-10 bg-white shadow hover:bg-black hover:text-white transition"
      >
        <FaChevronRight className="mx-auto" />
      </button>

      {/* Slider */}
      <div
        ref={sliderRef}
        className="flex gap-8 overflow-x-hidden scroll-smooth"
      >
        {products.map((item) => (
          <div
            key={item.id}
            className="min-w-[280px] group flex-shrink-0"
          >
            {/* Image */}
            <div className="relative bg-gray-100 overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-[320px] object-contain transition-transform duration-500 group-hover:scale-105"
              />

              {/* Hover Icons */}
              <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                <Icon icon={<FaShoppingCart />} />
                <Icon icon={<FaEye />} />
                <Icon icon={<FaHeart />} />
                <Icon icon={<FaSyncAlt />} />
              </div>
            </div>

            {/* Text */}
            <div className="text-center mt-4">
              <h3 className="text-sm text-gray-600">{item.name}</h3>
              <p className="font-semibold mt-1">{item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Icon = ({ icon }) => (
  <div className="w-10 h-10 bg-white flex items-center justify-center shadow hover:bg-black hover:text-white transition cursor-pointer">
    {icon}
  </div>
);

export default NewArrivals;
