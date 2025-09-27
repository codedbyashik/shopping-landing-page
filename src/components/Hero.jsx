import React, { useState, useEffect } from "react";
import shopBag from "../assets/shoppingbags.0.jpg"; // একটাই pic

const Hero = () => {
  // ছবি array (একটা pic + 2 placeholder)
  const images = [
    shopBag,
   
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-20 px-6 text-center md:text-left md:flex items-center justify-between container mx-auto">
      <div className="max-w-lg">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Shop Smarter, Live Better
        </h2>
        <p className="text-lg mb-6">
          Discover the best products at unbeatable prices.
        </p>
        <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-gray-100">
          Start Shopping
        </button>
      </div>

      {/* Auto changing image */}
      <img
        src={images[currentIndex]}
        alt="Hero Banner"
        className="rounded-2xl shadow-lg mt-8 md:mt-0 transition-all duration-700 ease-in-out"
      />
    </section>
  );
};

export default Hero;
