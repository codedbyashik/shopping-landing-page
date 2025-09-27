import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Products from "./components/Products";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import CheckoutModal from "./components/CheckoutModal";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // Sample products array
  const products = [
    { id: 1, name: "Leather Chair", price: 50 },
    { id: 2, name: "Wooden Table", price: 120 },
    { id: 3, name: "Laptop Bag", price: 35 },
    { id: 4, name: "Sofa Set", price: 300 },
    { id: 5, name: "Lamp", price: 25 },
    { id: 6, name: "Bookshelf", price: 80 },
  ];

  // Cart functions
  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (id) =>
    setCartItems((prev) => prev.filter((item) => item.id !== id));

  const increaseQuantity = (id) =>
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );

  const decreaseQuantity = (id) =>
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Filtered products for search
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Router>
      <Header
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        cartItems={cartItems}
        removeFromCart={removeFromCart}
        increaseQuantity={increaseQuantity}
        decreaseQuantity={decreaseQuantity}
        totalPrice={totalPrice}
        setCheckoutOpen={setCheckoutOpen}
      />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Categories setSearchTerm={setSearchTerm} />
              <Products
                products={filteredProducts}
                searchTerm={searchTerm}
                addToCart={addToCart}
              />
              <Testimonials />
              <Newsletter />
              <Footer />
            </>
          }
        />
        <Route
          path="/products"
          element={
            <Products
              products={filteredProducts}
              searchTerm={searchTerm}
              addToCart={addToCart}
            />
          }
        />
      </Routes>

      {checkoutOpen && (
        <CheckoutModal
          cartItems={cartItems}
          totalPrice={totalPrice}
          setCheckoutOpen={setCheckoutOpen}
        />
      )}
    </Router>
  );
}

export default App;
