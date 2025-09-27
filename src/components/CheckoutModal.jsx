import React, { useState, useEffect, useRef } from "react";

const CheckoutModal = ({ cartItems, totalPrice, setCheckoutOpen }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    payment: "Credit Card",
  });

  const modalRef = useRef();

  // Close modal on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setCheckoutOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setCheckoutOpen]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Order placed successfully!\nTotal: $${totalPrice}`);
    setCheckoutOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black bg-opacity-50 transition-opacity duration-300"></div>

      {/* Modal panel */}
      <div
        ref={modalRef}
        className="relative bg-white w-full max-w-md h-full shadow-xl transform transition-transform duration-300 translate-x-0 animate-slideIn"
      >
        <button
          onClick={() => setCheckoutOpen(false)}
          className="absolute top-4 right-4 text-red-500 text-xl font-bold hover:text-red-700"
        >
          ✖
        </button>
        <div className="p-6 flex flex-col h-full overflow-y-auto">
          <h2 className="text-2xl font-bold mb-4">Checkout</h2>

          {cartItems.length === 0 ? (
            <p className="text-gray-500 text-center my-4">Your cart is empty</p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full border rounded px-3 py-2"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full border rounded px-3 py-2"
              />
              <textarea
                name="address"
                placeholder="Address"
                value={form.address}
                onChange={handleChange}
                required
                className="w-full border rounded px-3 py-2"
              />
              <select
                name="payment"
                value={form.payment}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2"
              >
                <option>Credit Card</option>
                <option>PayPal</option>
                <option>Cash on Delivery</option>
              </select>

              <p className="font-bold">Total: ${totalPrice}</p>
              <button
                type="submit"
                disabled={cartItems.length === 0}
                className={`w-full py-2 rounded-lg ${
                  cartItems.length === 0
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                Place Order
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Tailwind animation */}
      <style>{`
        @keyframes slideIn {
          0% { transform: translateX(100%); }
          100% { transform: translateX(0); }
        }
        .animate-slideIn {
          animation: slideIn 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default CheckoutModal;
