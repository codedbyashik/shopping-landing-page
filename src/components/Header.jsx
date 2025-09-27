import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";

const Header = ({
  searchTerm,
  setSearchTerm,
  cartItems,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  totalPrice,
  setCheckoutOpen,
}) => {
  const [cartOpen, setCartOpen] = useState(false);
  const cartRef = useRef(null);

  // Close cart when clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (cartRef.current && !cartRef.current.contains(event.target)) {
        setCartOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        <h1 className="text-2xl font-black text-blue-600">ShopEase</h1>

        <nav className="hidden md:flex space-x-6">
          <Link to="/" className="hover:text-blue-600">
            Home
          </Link>
          <Link to="/categories" className="hover:text-blue-600">
            Categories
          </Link>
          <Link to="/products" className="hover:text-blue-600">
            Products
          </Link>
          <Link to="/testimonials" className="hover:text-blue-600">
            Testimonials
          </Link>
        </nav>

        <div className="relative flex items-center space-x-3" ref={cartRef}>
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border rounded-lg px-3 py-1 hidden md:block"
          />
          <button
            onClick={() => setCartOpen(!cartOpen)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 relative"
          >
            🛒 Cart ({cartItems.length})
          </button>

          {/* Cart Sidebar */}
          <div
            className={`fixed top-0 right-0 h-full w-80 bg-white shadow-xl z-50 transform transition-transform duration-300 ${
              cartOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div className="p-6 flex flex-col h-full">
              <h4 className="text-xl font-bold mb-4">Your Cart</h4>
              {cartItems.length === 0 ? (
                <p className="text-gray-500">Cart is empty</p>
              ) : (
                <ul className="flex-1 overflow-y-auto">
                  {cartItems.map((item) => (
                    <li
                      key={item.id}
                      className="flex justify-between items-center mb-4 border-b pb-2"
                    >
                      <div>
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-gray-600">
                          ${item.price} x {item.quantity}
                        </p>
                      </div>
                      <div className="flex flex-col items-center space-y-1">
                        <div className="flex space-x-1">
                          <button
                            onClick={() => increaseQuantity(item.id)}
                            className="bg-gray-200 px-2 rounded hover:bg-gray-300"
                          >
                            +
                          </button>
                          <button
                            onClick={() => decreaseQuantity(item.id)}
                            className="bg-gray-200 px-2 rounded hover:bg-gray-300"
                          >
                            -
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 font-bold hover:text-red-700"
                        >
                          ✖
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {/* Total + Checkout */}
              <div className="mt-4">
                <p className="font-bold text-lg mb-2">Total: ${totalPrice}</p>
                <button
                  onClick={() => setCheckoutOpen(true)}
                  className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 mb-2"
                >
                  Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header; // ✅ Fixed: default export
