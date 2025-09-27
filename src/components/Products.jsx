import React, { useRef, useEffect } from "react";

const Products = ({ products, searchTerm, addToCart }) => {
  const productRefs = useRef([]);

  useEffect(() => {
    if (searchTerm.trim() === "") return;
    const index = products.findIndex((p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    if (index !== -1 && productRefs.current[index]) {
      productRefs.current[index].scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [searchTerm, products]);

  return (
    <section className="py-16 px-6">
      <h3 className="text-3xl font-bold text-center mb-10">
        Featured Products
      </h3>
      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 container mx-auto">
        {products.length === 0 ? (
          <p className="text-center col-span-full text-red-500 font-semibold text-lg">
            No products found
          </p>
        ) : (
          products.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => (productRefs.current[index] = el)}
              className={`bg-white rounded-2xl shadow hover:shadow-xl transition p-4 ${
                searchTerm &&
                item.name.toLowerCase().includes(searchTerm.toLowerCase())
                  ? "border-4 border-blue-500"
                  : ""
              }`}
            >
              <div className="h-48 w-full bg-gray-200 rounded-xl mb-4 flex items-center justify-center text-gray-500">
                Image
              </div>
              <h4 className="text-lg font-semibold">{item.name}</h4>
              <p className="text-gray-600 mb-2">${item.price}</p>
              <button
                onClick={() => addToCart(item)}
                className="bg-blue-600 text-white w-full py-2 rounded-lg hover:bg-blue-700"
              >
                Add to Cart
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default Products;
