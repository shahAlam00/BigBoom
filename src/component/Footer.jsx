import React from "react";


import {
  FaRocket,
  FaDollarSign,
  FaHeadset,
  FaGift,
  FaFacebookF,
  FaTwitter,
  FaPinterestP,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaArrowUp
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white border-t">

      {/* TOP SERVICES */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center ">
          <Service icon={<FaRocket />} title="FREE SHIPPING" />
          <Service icon={<FaDollarSign />} title="30 DAYS MONEY BACK" />
          <Service icon={<FaHeadset />} title="24/7 HELP CENTER" />
          <Service icon={<FaGift />} title="GIFT PROMOTION" />
        </div>
      </div>

      {/* MAIN FOOTER */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14">

          {/* SHOP */}
          <FooterCol
            title="SHOP"
            links={[
              "New Arrivals",
              "Sale & Special Offer",
              "Living Room",
              "Furniture Decor",
              "Lamp & Lighting",
              "Sofa & Chair",
              "Home & Kitchens",
            ]}
          />

          {/* INFORMATION */}
          <FooterCol
            title="INFORMATION"
            links={[
              "About Us",
              "Customer Services",
              "Blog",
              "Page 404",
              "Sizing Guide",
              "FAQs",
              "Contact Us",
            ]}
          />

          {/* ORDER */}
          <FooterCol
            title="ORDER"
            links={[
              "My Account",
              "View Bag",
              "Privacy Policy",
              "Cookie Policy",
            ]}
          />

          {/* NEWSLETTER */}
          <div>
            <h4 className="font-semibold text-sm mb-5">
              SIGN UP FOR NEWSLETTER
            </h4>
            <p className="text-sm text-gray-600 mb-6">
              Don't miss out on exciting promotions and the latest shopping news
            </p>

            <div className="flex border mb-6">
              <input
                type="email"
                placeholder="Your email address..."
                className="w-full px-4 py-3 text-sm outline-none"
              />
              <button className="bg-black text-white px-6 text-sm">
                SUBSCRIBE
              </button>
            </div>

            {/* SOCIAL ICONS */}
            <div className="flex gap-3">
              <SocialIcon icon={<FaFacebookF />} />
              <SocialIcon icon={<FaTwitter />} />
              <SocialIcon icon={<FaPinterestP />} />
              <SocialIcon icon={<FaInstagram />} />
              <SocialIcon icon={<FaYoutube />} />
              <SocialIcon icon={<FaLinkedinIn />} />
            </div>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="border-t py-6 text-center text-sm text-gray-500">
        Copyright © 2022. Designed by{" "}
        <span className="text-orange-500">SmartAddons.Com</span>. All Rights Reserved.
      </div>


      {/* SCROLL TO TOP */}
<button
  onClick={() =>
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }
  className="
    fixed bottom-6 right-6 z-50
    w-10 h-10
    bg-black text-white
    flex items-center justify-center
    hover:bg-orange-500 transition
  "
>
  <FaArrowUp size={14} />
</button>

    </footer>
  );
};

/* ===== SMALL COMPONENTS ===== */

const Service = ({ icon, title }) => (
  <div className="flex flex-col items-center text-center max-w-xs mx-auto">
    <div className="text-3xl mb-4">{icon}</div>
    <h4 className="font-semibold text-sm mb-2">{title}</h4>
    <p className="text-sm text-gray-500 leading-relaxed">
      Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium
    </p>
  </div>
);


const FooterCol = ({ title, links }) => (
  <div>
    <h4 className="font-semibold text-sm mb-5">{title}</h4>
    <ul className="space-y-3 text-sm text-gray-600">
      {links.map((link, i) => (
        <li key={i} className="hover:text-black cursor-pointer">
          {link}
        </li>
      ))}
    </ul>
  </div>
);

const SocialIcon = ({ icon }) => (
  <div className="w-10 h-10 border flex items-center justify-center text-sm hover:bg-black hover:text-white transition cursor-pointer">
    {icon}
  </div>
);

export default Footer;
