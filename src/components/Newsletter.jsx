import React from "react";

const Newsletter = () => {
  return (
    <section className="py-16 px-6 text-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
      <h3 className="text-3xl font-bold mb-4">Stay Updated!</h3>
      <p className="mb-6">
        Subscribe to our newsletter for latest offers & deals
      </p>
      <div className="flex justify-center">
        <input
          type="email"
          placeholder="Enter your email"
          className="px-4 py-2 rounded-l-lg w-64 text-gray-900"
        />
        <button className="bg-blue-700 px-6 py-2 rounded-r-lg hover:bg-blue-800">
          Subscribe
        </button>
      </div>
    </section>
  );
};

export default Newsletter;
