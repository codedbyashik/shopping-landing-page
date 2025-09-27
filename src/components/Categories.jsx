import React from "react";
import { useNavigate } from "react-router-dom";

const Categories = ({ setSearchTerm }) => {
  const categories = ["Electronics", "Fashion", "Home", "Beauty"];
  const navigate = useNavigate();

  const handleCategoryClick = (cat) => {
    setSearchTerm(cat); // search term update
    navigate("/products"); // redirect to products page
  };

  return (
    <section className="py-16 px-6 bg-gray-50">
      <h3 className="text-3xl font-bold text-center mb-10">Shop by Category</h3>
      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 container mx-auto">
        {categories.map((cat, i) => (
          <div
            key={i}
            onClick={() => handleCategoryClick(cat)}
            className="bg-white rounded-2xl shadow hover:shadow-lg p-6 text-center cursor-pointer"
          >
            <img
              src={`https://picsum.photos/200/150?random=${i}`}
              alt={cat}
              className="rounded-xl mx-auto mb-4"
            />
            <h4 className="text-lg font-semibold">{cat}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
