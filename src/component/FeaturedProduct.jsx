import React, { useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import Arrival1 from '../assets/Arrival1.jpg'
import Arrival2 from '../assets/Arrival2.jpg'
import Arrival3 from '../assets/Arrival3.jpg'
import Arrival4 from '../assets/Arrival4.jpg'

const products = [
  {
    title: "Dicta vidisse inermis",
    price: "$56.00",
    leftImg: Arrival1,
    rightImg: Arrival1
  },
  {
    title: "Modern Table Lamp",
    price: "$72.00",
    leftImg: Arrival2,
    rightImg: Arrival2
  },
  {
    title: "Modern Table Lamp",
    price: "$72.00",
    leftImg: Arrival3,
    rightImg: Arrival3
  },
  {
    title: "Modern Table Lamp",
    price: "$72.00",
    leftImg: Arrival4,
    rightImg: Arrival4
  },
];

const FeaturedProduct = () => {
  const [index, setIndex] = useState(0);

  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? products.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setIndex((prev) => (prev === products.length - 1 ? 0 : prev + 1));
  };

  return (
    /* py-10 for mobile, py-16 for desktop */
    <section className="py-10 lg:py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        {/* grid-cols-1 for mobile, md:grid-cols-2 for desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-center group relative">

          {/* LEFT SIDE (Product Details) */}
          {/* order-2 on mobile, md:order-1 on desktop so image comes first on mobile if you want, 
              but keeping it order-1 to match your code */}
          <div className="flex flex-col items-center text-center relative order-2 md:order-1 pt-6 md:pt-0">
            {/* Image size responsive: w-48 on mobile, w-64 on desktop */}
            <img
              src={products[index].leftImg}
              className="w-48 md:w-64 object-contain transition-all duration-500"
              alt={products[index].title}
            />

            <p className="mt-4 md:mt-6 text-gray-500 text-sm px-4">
              {products[index].title}
            </p>
            <p className="font-semibold mt-2 text-lg">
              {products[index].price}
            </p>

            <button className="mt-5 bg-black text-white px-8 py-3 text-sm font-bold hover:bg-orange-500 transition-colors duration-300">
              ADD TO CART
            </button>

            {/* ARROWS: 
                Mobile: Always visible, slightly smaller
                Desktop: Opacity-0, group-hover:opacity-100 (As per your layout) */}
            <button
              onClick={prevSlide}
              className="absolute left-[-10px] md:left-0 top-1/2 -translate-y-1/2 
              opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all
              bg-white shadow-lg p-3 rounded-full z-10 hover:bg-orange-500 hover:text-white"
            >
              <FaArrowLeft size={18} />
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-[-10px] md:right-0 top-1/2 -translate-y-1/2 
              opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all
              bg-white shadow-lg p-3 rounded-full z-10 hover:bg-orange-500 hover:text-white"
            >
              <FaArrowRight size={18} />
            </button>
          </div>

          {/* RIGHT BIG IMAGE */}
          <div className="w-full order-1 md:order-2">
            {/* Height responsive: h-[300px] on mobile, h-[500px] on desktop */}
            <img
              src={products[index].rightImg}
              className="w-full h-[300px] md:h-[500px] object-cover rounded-sm shadow-sm transition-all duration-500"
              alt="featured"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default FeaturedProduct;