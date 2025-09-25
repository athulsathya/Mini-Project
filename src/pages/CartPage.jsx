import React from "react";
import { useCart } from "../Context/CartContext";
import { useAuth } from "../Context/AuthContext";

export default function CartPage() {
  const { cart, removeFromCart, clearCart, setCart } = useCart();
  const { user } = useAuth();

  const total = cart.reduce((s, it) => s + (it.price || 0), 0);

  const checkout = () => {
    if (!user) return alert("Please login to place order");
    // create order in localStorage
    const orders = JSON.parse(localStorage.getItem("fo_orders_v1") || "[]");
    const order = {
      id: Date.now(),
      userId: user.id,
      items: cart,
      total,
      status: "Pending",
      createdAt: Date.now(),
    };
    orders.push(order);
    localStorage.setItem("fo_orders_v1", JSON.stringify(orders));
    clearCart();
    alert("Order placed!");
  };

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            {cart.map((item, idx) => (
              <div
                key={idx}
                className="p-4 bg-white rounded shadow mb-3 flex items-center gap-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded"
                />
                <div className="flex-1">
                  <div className="font-semibold">{item.name}</div>
                  <div className="text-sm text-gray-500">{item.category}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold">₹{item.price}</div>
                  <button
                    onClick={() => removeFromCart(idx)}
                    className="text-red-500 text-sm mt-1"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 bg-white rounded shadow">
            <div className="font-semibold">Order Summary</div>
            <div className="mt-3">Items: {cart.length}</div>
            <div className="mt-1 font-bold">Total: ₹{total}</div>
            <button
              onClick={checkout}
              className="mt-4 w-full bg-green-600 text-white px-4 py-2 rounded"
            >
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
