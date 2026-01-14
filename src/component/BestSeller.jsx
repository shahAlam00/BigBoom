import React, { useState } from "react";
import Seller1 from '../assets/Seller1.jpg'
import Seller2 from '../assets/Seller2.jpg'
import Seller3 from '../assets/Seller3.jpg'
import Seller4 from '../assets/Seller4.jpg'
import Seller5 from '../assets/Seller5.jpg'
import Seller6 from '../assets/Seller6.jpg'
import Seller7 from '../assets/Seller7.jpg'
import Seller10 from '../assets/Seller10.jpg'
const categories = ["Decor", "Kitchen", "Living Room", "Sofa"];

const productsData = {
  Decor: [
    {
      title: "Venison filet mignon",
      price: "$66.00",
      image: Seller1,
      
    },
    {
      title: "Swine brisket shortlo",
      price: "$65.00",
      image: Seller2
    },
    {
      title: "Boudin porkbell shou",
      price: "$126.00",
      image: Seller3
    },
    {
      title: "Biltong ground round",
      price: "$98.00",
      image: Seller4
    },
  ],
 
  Kitchen: [
    {
      title: "Ceramic Bowl",
      price: "$55.00",
      image: Seller5
    },
    {
      title: "Wooden Board",
      price: "$60.00",
      image: Seller4
    },
    {
      title: "Wooden Board",
      price: "$60.00",
      image: Seller3
    },
    {
      title: "Wooden Board",
      price: "$60.00",
      image: Seller1
    },
  ],
  "Living Room": [
    {
      title: "Designer Chair",
      price: "$120.00",
      image: Seller3
    },
    {
      title: "Designer Chair",
      price: "$120.00",
      image: Seller2
    },
    {
      title: "Designer Chair",
      price: "$120.00",
      image: Seller1
    },
    {
      title: "Designer Chair",
      price: "$120.00",
      image: Seller7
    },
  ],
  Sofa: [
    {
      title: "Luxury Sofa",
      price: "$899.00",
      image: Seller2
    },
    {
      title: "Luxury Sofa",
      price: "$899.00",
      image: Seller1
    },
    {
      title: "Luxury Sofa",
      price: "$899.00",
      image: Seller5
    },
    {
      title: "Luxury Sofa",
      price: "$899.00",
      image: Seller7
    },
  ],
};

const Bestseller = () => {
  const [activeCategory, setActiveCategory] = useState("Decor");

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADING */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold">BESTSELLER</h2>
          <p className="text-gray-400 mt-3 text-md">
            Lorem ipsum is simply dummy text of the printing industry
          </p>
        </div>

        {/* TABS */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-12 py-5 text-sm font-bold transition-colors duration-200
                ${
                  activeCategory === cat
                    ? "bg-orange-500 text-white"
                    : "bg-gray-100 hover:bg-black hover:text-white"
                }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {productsData[activeCategory].map((item, index) => (
            <div key={index} className="text-center">

              {/* IMAGE */}
              <div className="bg-gray-50 p-6">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-72 object-contain
                  transition-transform duration-300
                  hover:scale-105"
                />
              </div>

              {/* INFO */}
              <h3 className="mt-4 text-gray-600 text-2xl">
                {item.title}
              </h3>
              <p className="font-semibold mt-1 text-2xl">
                {item.price}
              </p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 my-15">
          {productsData[activeCategory].map((item, index) => (
            <div key={index} className="text-center">

              {/* IMAGE */}
              <div className="bg-gray-50 p-6">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-72 object-contain
                  transition-transform duration-300
                  hover:scale-105"
                />
              </div>

              {/* INFO */}
              <h3 className="mt-4 text-gray-600 text-2xl">
                {item.title}
              </h3>
              <p className="font-semibold mt-1 text-2xl">
                {item.price}
              </p>
            </div>
          ))}
        </div>

      </div>


<div className="w-full lg:max-w-400 mx-auto my-6 lg:my-30 flex justify-center items-center transition-all px-0">
  <div className="w-full">
    <img 
      src={Seller10} 
      alt="Seller Banner" 
   
      className="w-full h-auto object-contain block" 
    />
  </div>
</div>
    </section>
  );
};

export default Bestseller;
