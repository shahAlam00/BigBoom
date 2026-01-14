// import React from "react";
// import { FiSearch } from "react-icons/fi";
// import { IoMdMailUnread } from "react-icons/io";
// import { IoIosArrowDown } from "react-icons/io";
// import { CiHeart } from "react-icons/ci";
// function Navbar() {
//   return (
//     <nav className="bg-[#ffffff] w-full h-26 flex justify-around items-center fixed shadow-[0_6px_10px_-4px_rgba(0,0,0,0.25)]  z-10 ">
//       <div className="text-black font-semibold flex gap-5 ">
//         <a href="#" className="hover:text-orange-500">HOME</a>
//         <div className="relative group cursor-pointer ">
//           <div className=" flex justify-center items-center hover:text-orange-600 transition-all duration-200">
//             <span>FEATURES</span>
//             <span>
//               <IoIosArrowDown size={20} />
//             </span>
//           </div>
//           <div className="absolute  p-12   left-0
//   opacity-0 pointer-events-none 
//   group-hover:opacity-100 group-hover:pointer-events-auto 
//   transition duration-200 group-hover:z-10
//   bg-[#FFFFFF] w-270 h-140 shadow-lg">
  
//     <div  className="flex  gap-8">
    
//       <div className="  text-gray-500">
//         <h2 className="text-semibold font-medium text-black pb-2 text-[22px]">SHOP PAGE</h2>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Sidebar left <span>(Outside content)</span></p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Sidebar left <span>(Inside content)</span></p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Sidebar left,right <span>(Off Canvas)</span></p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Category Featrues</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Product bundles</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Refine search more</p>
//       </div>
//       <div className="  text-gray-500">
//           <h2 className="text-semibold font-medium text-black pb-2 text-[22px]">SHOP STYLE</h2>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Grid Columns <span>(Outside content)</span></p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Quick shop product</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Countdown of special offer</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Show orders</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Out of stock</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Color swatches pro</p>
//       </div>
//       <div className="  text-gray-500">
//           <h2 className="text-semibold font-medium text-black pb-2 text-[22px]">PRODUCT PAGES</h2>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Sidebar left <span>(Outside content)</span></p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Sidebar left <span>(Inside content)</span></p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Sidebar left,right <span>(Off Canvas)</span></p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">All sidebar <span>(Layout Fluid)</span></p>
//       </div>
//       <div className="  text-gray-500">
//           <h2 className="text-semibold font-medium text-black pb-2 text-[22px]">PRODUCT STYLE</h2>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">checkbox and radio style</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Product gallery</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Zoom image</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Image size chart</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Tabs horizontal</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Show orders</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Color swatches pro</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Countdown of special offer</p>
//          <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Videos</p>
//           <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Custom tab</p>
//       </div>


//   </div>

// </div>

//         </div>
       
//         <div className="relative group cursor-pointer ">
//           <div className=" flex justify-center items-center hover:text-orange-600 transition-all duration-200">
//             <span>SHOP</span>
//             <span>
//               <IoIosArrowDown size={20} />
//             </span>
//           </div>
//           <div className="absolute  p-12    right-0 left-0
//   opacity-0 pointer-events-none 
//   group-hover:opacity-100 group-hover:pointer-events-auto 
//   transition duration-200 group-hover:z-10
//   bg-[#FFFFFF] w-350 h-140 shadow-lg">
  
//     <div  className="flex  gap-20 w-full">
    
//       <div className="  text-gray-500">
//         <h2 className="text-semibold font-medium text-black pb-2 text-[22px]">INTERIOR</h2>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Children badroom's</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Furniture Hardware</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Sofas and Armchairs</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Category Featrues</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Storage Elements</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Tables and Chairs</p>
//       </div>
//       <div className="  text-gray-500">
//           <h2 className="text-semibold font-medium text-black pb-2 text-[22px]">OFFICE</h2>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Children badroom's</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Furniture Hardware</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Sofas and Armchairs</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Storage Elements</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Storage Elements</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Tables and Chairs</p>
//       </div>
//       <div className="  text-gray-500">
//           <h2 className="text-semibold font-medium text-black pb-2 text-[22px]">DOCTOR</h2>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Children badroom's</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Furniture Hardware</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Sofas and Armchairs</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Storage Elements</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Storage Elements</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Tables and Chairs</p>
//       </div>
//       <div className="  text-gray-500">
//           <h2 className="text-semibold font-medium text-black pb-2 text-[22px]">LIVING ROOM</h2>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Coffee Table</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Hall Tables</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Lamp Table</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">TV & Videos</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">TV Unit</p>
//       </div>
//       <div className="  text-gray-500">
//           <h2 className="text-semibold font-medium text-black pb-2 text-[22px]">BEDROOM</h2>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Bed Frames</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Bedside Tables</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Children's Bedrooms</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Mattress</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Mlily Sleep Series</p>
//       </div>
//       <div className="  text-gray-500">
//           <h2 className="text-semibold font-medium text-black pb-2 text-[22px]">SOFA</h2>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Children's Bedrooms</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Furniture Hardware</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Sofas and Armchairs</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Storage Elements</p>
//         <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Tables and Chairs</p>
//       </div>
//   </div>

// </div>

//       </div>
//         <div className="relative group cursor-pointer ">
//           <div className=" flex justify-center items-center hover:text-orange-600 transition-all duration-200">
//             <span>PAGES</span>
//             <span>
//               <IoIosArrowDown size={20} />
//             </span>
//           </div>
//           <div className="absolute  p-12   left-0
//   opacity-0 pointer-events-none 
//   group-hover:opacity-100 group-hover:pointer-events-auto 
//   transition duration-200 group-hover:z-10
//   bg-[#FFFFFF] w-110 h-100 shadow-lg">
//     <div  className="flex  gap-8">
    
//       <div className="  text-gray-500">
 
//         <p className="py-2 hover:text-orange-500">About Us</p>
//         <p className="py-2 hover:text-orange-500">Our Team</p>
//         <p className="py-2 hover:text-orange-500">Services</p>
//         <p className="py-2 hover:text-orange-500">FAQ's</p>
//         <p className="py-2 hover:text-orange-500">Contact Us</p>
//         <p className="py-2 hover:text-orange-500">Store Location</p>
//         <p className="py-2 hover:text-orange-500">Support 24/7 page</p>
//         <p className="py-2 hover:text-orange-500">SiteMap</p>
//       </div>
//       <div className="  text-gray-500">
 
//         <p className="py-2 hover:text-orange-500">Comming Soon</p>
//         <p className="py-2 hover:text-orange-500">Page 404</p>
//         <p className="py-2 hover:text-orange-500">Testimonials</p>
//         <p className="py-2 hover:text-orange-500">Typography</p>
//         <p className="py-2 hover:text-orange-500">Photo Gallery</p>
//         <p className="py-2 hover:text-orange-500">Best Seller</p>
//         <p className="py-2 hover:text-orange-500">Most Arrivals</p>
//         <p className="py-2 hover:text-orange-500">New Rated</p>
//       </div>

//   </div>
// </div>
//         </div>
//         <div className="relative group cursor-pointer ">
//           <div className=" flex justify-center items-center hover:text-orange-600 transition-all duration-200">
//             <span>BLOG</span>
//             <span>
//               <IoIosArrowDown size={20} />
//             </span>
//           </div>
//           <div className="absolute  p-12   left-0
//   opacity-0 pointer-events-none 
//   group-hover:opacity-100 group-hover:pointer-events-auto 
//   transition duration-200 group-hover:z-10
//   bg-[#FFFFFF] w-100 h-75 shadow-lg">
  
//     <div  className="flex  gap-15">
    
//       <div className="  text-gray-500">
 
//         <p className="py-2 hover:text-orange-500">Blog 1 Columns</p>
//         <p className="py-2 hover:text-orange-500">Blog 2 Columns</p>
//         <p className="py-2 hover:text-orange-500">Blog 3 Columns</p>
//         <p className="py-2 hover:text-orange-500">Blog 4 Columns</p>
//         <p className="py-2 hover:text-orange-500">Blog List</p>
//       </div>
//       <div className="  text-gray-500">
 
//         <p className="py-2 hover:text-orange-500">Default</p>
//         <p className="py-2 hover:text-orange-500">Page Detail 1</p>
//         <p className="py-2 hover:text-orange-500">Page Detail 2</p>
//         <p className="py-2 hover:text-orange-500">Page Detail 3</p>
//         <p className="py-2 hover:text-orange-500">Page Detail 4</p>
//         <p className="py-2 hover:text-orange-500">Page Detail 5</p>

//       </div>

//   </div>

// </div>

//         </div>
//       </div>

//       <div>
//         <img
//           src="https://opencart.smartaddons.com/themes/so_bigboom/image/catalog/logo.png"
//           alt=""
//         />
//       </div>

//       <div className="text-black font-semibold flex gap-5 justify-center items-center">
//         <div className="relative group cursor-pointer">
//           {/* ENG Button */}
//           <div className="flex justify-center items-center gap-1 hover:text-orange-600">
//             <span className=" font-medium">ENG</span>
//             <span>
//               <IoIosArrowDown size={20} />
//             </span>
//           </div>

//           {/* Dropdown */}
//           <div
//             className="absolute right-0  w-24 
//                bg-white shadow-lg rounded
//                opacity-0 invisible
//                group-hover:opacity-100 group-hover:visible
//                transition-all duration-200 group-hover:z-10"
//           >
//             <p className="px-4 py-2 hover:bg-gray-100">ENG</p>
//             <p className="px-4 py-2 hover:bg-gray-100">HIN</p>
//             <p className="px-4 py-2 hover:bg-gray-100">URD</p>
//           </div>
//         </div>

//         <div className="relative group cursor-pointer">
//           <div className="flex justify-center items-center gap-1 hover:text-orange-600">
//             <span className="">USD</span>
//             <span>
//               <IoIosArrowDown size={20} />
//             </span>
//           </div>

//           <div
//             className="absolute right-0 w-24 shadow-lg bg-white  invisible group-hover:visible opacity-0
//                            group-hover:opacity-100 transition-all duration-100 group-hover:z-10"
//           >
//             <p className="px-4 py-2">EUR</p>
//             <p className="px-4 py-2">GBP</p>
//             <p className="px-4 py-2">USD</p>
//           </div>
//         </div>
//         <a className="hover:text-orange-600" href="#">
//           LOGIN/REGISTER
//         </a>
//         <FiSearch size={20} className="hover:text-orange-600" />
//         <CiHeart size={25} className="hover:text-orange-600" />
//         <IoMdMailUnread size={20} className="hover:text-orange-600" />
//       </div>
//     </nav>
//   );
// }

// export default Navbar;
import React, { useState } from 'react';
import { IoIosArrowDown, IoMdMenu, IoMdClose, IoMdMailUnread } from "react-icons/io";
import { FiSearch } from "react-icons/fi";
import { CiHeart } from "react-icons/ci";

const Navbar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <>
      <nav className="bg-[#ffffff] w-full h-26 flex justify-around items-center fixed shadow-[0_6px_10px_-4px_rgba(0,0,0,0.25)] z-50">
        
        {/* Mobile Burger Icon */}
        <div className="lg:hidden" onClick={() => setIsMobileOpen(true)}>
          <IoMdMenu size={30} className="cursor-pointer ml-4" />
        </div>

        {/* --- DESKTOP NAV (APKA ORIGINAL CODE 100% SAME) --- */}
        <div className="hidden lg:flex text-black font-semibold gap-5">
          <a href="#" className="hover:text-orange-500">HOME</a>
          
          {/* FEATURES */}
          <div className="relative group cursor-pointer ">
            <div className=" flex justify-center items-center hover:text-orange-600 transition-all duration-200">
              <span>FEATURES</span>
              <span><IoIosArrowDown size={20} /></span>
            </div>
            <div className="absolute p-12 left-0 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition duration-200 group-hover:z-10 bg-[#FFFFFF] w-270 h-140 shadow-lg">
              <div className="flex gap-8">
                <div className="text-gray-500">
                  <h2 className="text-semibold font-medium text-black pb-2 text-[22px]">SHOP PAGE</h2>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Sidebar left <span>(Outside content)</span></p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Sidebar left <span>(Inside content)</span></p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Sidebar left,right <span>(Off Canvas)</span></p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Category Featrues</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Product bundles</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Refine search more</p>
                </div>
                <div className="text-gray-500">
                  <h2 className="text-semibold font-medium text-black pb-2 text-[22px]">SHOP STYLE</h2>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Grid Columns <span>(Outside content)</span></p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Quick shop product</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Countdown of special offer</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Show orders</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Out of stock</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Color swatches pro</p>
                </div>
                <div className="text-gray-500">
                  <h2 className="text-semibold font-medium text-black pb-2 text-[22px]">PRODUCT PAGES</h2>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Sidebar left <span>(Outside content)</span></p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Sidebar left <span>(Inside content)</span></p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Sidebar left,right <span>(Off Canvas)</span></p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">All sidebar <span>(Layout Fluid)</span></p>
                </div>
                <div className="text-gray-500">
                  <h2 className="text-semibold font-medium text-black pb-2 text-[22px]">PRODUCT STYLE</h2>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">checkbox and radio style</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Product gallery</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Zoom image</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Image size chart</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Tabs horizontal</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Show orders</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Color swatches pro</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Countdown of special offer</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Videos</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Custom tab</p>
                </div>
              </div>
            </div>
          </div>

          {/* SHOP */}
          <div className="relative group cursor-pointer ">
            <div className=" flex justify-center items-center hover:text-orange-600 transition-all duration-200">
              <span>SHOP</span>
              <span><IoIosArrowDown size={20} /></span>
            </div>
            <div className="absolute p-12 right-0 left-0 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition duration-200 group-hover:z-10 bg-[#FFFFFF] w-350 h-140 shadow-lg">
              <div className="flex gap-20 w-full">
                <div className="text-gray-500">
                  <h2 className="text-semibold font-medium text-black pb-2 text-[22px]">INTERIOR</h2>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Children badroom's</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Furniture Hardware</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Sofas and Armchairs</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Category Featrues</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Storage Elements</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Tables and Chairs</p>
                </div>
                <div className="text-gray-500">
                  <h2 className="text-semibold font-medium text-black pb-2 text-[22px]">OFFICE</h2>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Children badroom's</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Furniture Hardware</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Sofas and Armchairs</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Storage Elements</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Storage Elements</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Tables and Chairs</p>
                </div>
                <div className="text-gray-500">
                  <h2 className="text-semibold font-medium text-black pb-2 text-[22px]">DOCTOR</h2>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Children badroom's</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Furniture Hardware</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Sofas and Armchairs</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Storage Elements</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Storage Elements</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Tables and Chairs</p>
                </div>
                <div className="text-gray-500">
                  <h2 className="text-semibold font-medium text-black pb-2 text-[22px]">LIVING ROOM</h2>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Coffee Table</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Hall Tables</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Lamp Table</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">TV & Videos</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">TV Unit</p>
                </div>
                <div className="text-gray-500">
                  <h2 className="text-semibold font-medium text-black pb-2 text-[22px]">BEDROOM</h2>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Bed Frames</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Bedside Tables</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Children's Bedrooms</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Mattress</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Mlily Sleep Series</p>
                </div>
                <div className="text-gray-500">
                  <h2 className="text-semibold font-medium text-black pb-2 text-[22px]">SOFA</h2>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Children's Bedrooms</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Furniture Hardware</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Sofas and Armchairs</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Storage Elements</p>
                  <p className="py-2 hover:text-orange-500 hover:translate-x-3 transition-all duration-300">Tables and Chairs</p>
                </div>
              </div>
            </div>
          </div>

          {/* PAGES */}
          <div className="relative group cursor-pointer ">
            <div className=" flex justify-center items-center hover:text-orange-600 transition-all duration-200">
              <span>PAGES</span>
              <span><IoIosArrowDown size={20} /></span>
            </div>
            <div className="absolute p-12 left-0 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition duration-200 group-hover:z-10 bg-[#FFFFFF] w-110 h-100 shadow-lg">
              <div className="flex gap-8">
                <div className="text-gray-500">
                  <p className="py-2 hover:text-orange-500">About Us</p>
                  <p className="py-2 hover:text-orange-500">Our Team</p>
                  <p className="py-2 hover:text-orange-500">Services</p>
                  <p className="py-2 hover:text-orange-500">FAQ's</p>
                  <p className="py-2 hover:text-orange-500">Contact Us</p>
                  <p className="py-2 hover:text-orange-500">Store Location</p>
                  <p className="py-2 hover:text-orange-500">Support 24/7 page</p>
                  <p className="py-2 hover:text-orange-500">SiteMap</p>
                </div>
                <div className="text-gray-500">
                  <p className="py-2 hover:text-orange-500">Comming Soon</p>
                  <p className="py-2 hover:text-orange-500">Page 404</p>
                  <p className="py-2 hover:text-orange-500">Testimonials</p>
                  <p className="py-2 hover:text-orange-500">Typography</p>
                  <p className="py-2 hover:text-orange-500">Photo Gallery</p>
                  <p className="py-2 hover:text-orange-500">Best Seller</p>
                  <p className="py-2 hover:text-orange-500">Most Arrivals</p>
                  <p className="py-2 hover:text-orange-500">New Rated</p>
                </div>
              </div>
            </div>
          </div>

          {/* BLOG */}
          <div className="relative group cursor-pointer ">
            <div className=" flex justify-center items-center hover:text-orange-600 transition-all duration-200">
              <span>BLOG</span>
              <span><IoIosArrowDown size={20} /></span>
            </div>
            <div className="absolute p-12 left-0 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition duration-200 group-hover:z-10 bg-[#FFFFFF] w-100 h-75 shadow-lg">
              <div className="flex gap-15">
                <div className="text-gray-500">
                  <p className="py-2 hover:text-orange-500">Blog 1 Columns</p>
                  <p className="py-2 hover:text-orange-500">Blog 2 Columns</p>
                  <p className="py-2 hover:text-orange-500">Blog 3 Columns</p>
                  <p className="py-2 hover:text-orange-500">Blog 4 Columns</p>
                  <p className="py-2 hover:text-orange-500">Blog List</p>
                </div>
                <div className="text-gray-500">
                  <p className="py-2 hover:text-orange-500">Default</p>
                  <p className="py-2 hover:text-orange-500">Page Detail 1</p>
                  <p className="py-2 hover:text-orange-500">Page Detail 2</p>
                  <p className="py-2 hover:text-orange-500">Page Detail 3</p>
                  <p className="py-2 hover:text-orange-500">Page Detail 4</p>
                  <p className="py-2 hover:text-orange-500">Page Detail 5</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* LOGO */}
        <div>
          <img src="https://opencart.smartaddons.com/themes/so_bigboom/image/catalog/logo.png" alt="logo" className="h-8 lg:h-auto" />
        </div>

        {/* RIGHT SECTION (ORIGINAL CODE) */}
        <div className="text-black font-semibold flex gap-3 lg:gap-5 justify-center items-center">
          <div className="hidden lg:flex gap-5">
            <div className="relative group cursor-pointer">
              <div className="flex justify-center items-center gap-1 hover:text-orange-600">
                <span className=" font-medium">ENG</span>
                <IoIosArrowDown size={20} />
              </div>
              <div className="absolute right-0 w-24 bg-white shadow-lg rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 group-hover:z-10">
                <p className="px-4 py-2 hover:bg-gray-100">ENG</p>
                <p className="px-4 py-2 hover:bg-gray-100">HIN</p>
                <p className="px-4 py-2 hover:bg-gray-100">URD</p>
              </div>
            </div>

            <div className="relative group cursor-pointer">
              <div className="flex justify-center items-center gap-1 hover:text-orange-600">
                <span className="">USD</span>
                <IoIosArrowDown size={20} />
              </div>
              <div className="absolute right-0 w-24 shadow-lg bg-white invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-100 group-hover:z-10">
                <p className="px-4 py-2">EUR</p>
                <p className="px-4 py-2">GBP</p>
                <p className="px-4 py-2">USD</p>
              </div>
            </div>
          </div>

          <a className="hidden md:block hover:text-orange-600" href="#">LOGIN/REGISTER</a>
          <FiSearch size={20} className="hover:text-orange-600" />
          <CiHeart size={25} className="hover:text-orange-600" />
          <IoMdMailUnread size={20} className="hover:text-orange-600" />
        </div>
      </nav>

      {/* --- MOBILE DRAWER (SAME CONTENT) --- */}
      <div className={`fixed inset-0 bg-black/50 z-[100] transition-all ${isMobileOpen ? "opacity-100 visible" : "opacity-0 invisible"} lg:hidden`} onClick={() => setIsMobileOpen(false)}>
        <div className={`w-72 bg-white h-full overflow-y-auto p-5 transition-transform duration-300 ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}`} onClick={e => e.stopPropagation()}>
          <div className="flex justify-between items-center mb-6">
            <span className="font-bold text-xl">MENU</span>
            <IoMdClose size={30} onClick={() => setIsMobileOpen(false)} />
          </div>
          <ul className="flex flex-col gap-4 font-semibold">
            <li className="border-b pb-2">HOME</li>
            <li className="border-b pb-2">FEATURES</li>
            <li className="border-b pb-2">SHOP</li>
            <li className="border-b pb-2">PAGES</li>
            <li className="border-b pb-2">BLOG</li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Navbar;