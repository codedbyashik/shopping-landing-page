import React from "react";

const Cart = ({ cartItems }) => {
  return (
    <div className="fixed top-16 right-0 w-80 bg-white shadow-xl border-l border-gray-200 h-full overflow-y-auto z-50 p-4">
      <h3 className="text-xl font-bold mb-4">Your Cart</h3>
      {cartItems.length === 0 ? (
        <p className="text-gray-500">Cart is empty</p>
      ) : (
        <ul>
          {cartItems.map((item, index) => (
            <li key={index} className="flex justify-between mb-2 border-b pb-1">
              <span>{item.name}</span>
              <span>${item.price}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Cart;
