import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-6">
      <div className="container mx-auto grid md:grid-cols-3 gap-8">
        <div>
          <h5 className="text-xl font-bold text-white mb-4">ShopEase</h5>
          <p>Best place to buy your favorite products online.</p>
        </div>
        <div>
          <h5 className="text-xl font-bold text-white mb-4">Quick Links</h5>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:text-white">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Shop
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Contact
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h5 className="text-xl font-bold text-white mb-4">Contact</h5>
          <p>Email: support@shopease.com</p>
          <p>Phone: +880 1234 567890</p>
        </div>
      </div>
      <div className="text-center text-gray-500 mt-8">
        © 2025 ShopEase. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
