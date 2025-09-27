import React from "react";

const Testimonials = () => {
  return (
    <section className="py-16 px-6 bg-gray-50">
      <h3 className="text-3xl font-bold text-center mb-10">
        What Our Customers Say
      </h3>
      <div className="grid md:grid-cols-3 gap-8 container mx-auto">
        {[1, 2, 3].map((t) => (
          <div key={t} className="bg-white rounded-2xl shadow p-6 text-center">
            <p className="italic text-gray-600 mb-4">
              "Amazing quality products and super fast delivery. Highly
              recommend!"
            </p>
            <h4 className="font-bold">Customer {t}</h4>
            <span className="text-sm text-gray-500">Verified Buyer</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
