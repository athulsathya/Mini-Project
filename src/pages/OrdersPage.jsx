import React from "react";
import { useAuth } from "../Context/AuthContext";

export default function OrdersPage() {
  const { user } = useAuth();
  const orders = JSON.parse(localStorage.getItem("fo_orders_v1") || "[]");
  const mine = user ? orders.filter((o) => o.userId === user.id) : [];

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">My Orders</h2>
      {!user ? (
        <p>Please login to see your orders.</p>
      ) : mine.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        <div className="space-y-4">
          {mine.map((o) => (
            <div key={o.id} className="bg-white p-4 rounded shadow">
              <div className="flex justify-between">
                <div>Order #{o.id}</div>
                <div className="font-bold">₹{o.total}</div>
              </div>
              <div className="text-sm text-gray-500">Status: {o.status}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
