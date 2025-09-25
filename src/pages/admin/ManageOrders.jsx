import React, { useState, useEffect } from "react";

export default function ManageOrders() {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    setOrders(JSON.parse(localStorage.getItem("fo_orders_v1") || "[]"));
  }, []);

  const updateStatus = (id, status) => {
    const updated = orders.map((o) => (o.id === id ? { ...o, status } : o));
    setOrders(updated);
    localStorage.setItem("fo_orders_v1", JSON.stringify(updated));
  };

  return (
    <div className="container mx-auto p-6">
      <h3 className="text-xl font-bold mb-4">Orders</h3>
      {orders.length === 0 ? (
        <p>No orders</p>
      ) : (
        <div className="space-y-3">
          {orders.map((o) => (
            <div key={o.id} className="bg-white p-3 rounded shadow">
              <div className="flex justify-between">
                <div>Order #{o.id}</div>
                <div className="font-bold">₹{o.total}</div>
              </div>
              <div className="mt-2">
                Status: <strong>{o.status}</strong>
              </div>
              <div className="mt-2 flex gap-2">
                <button
                  onClick={() => updateStatus(o.id, "Preparing")}
                  className="px-2 py-1 bg-yellow-400 rounded"
                >
                  Preparing
                </button>
                <button
                  onClick={() => updateStatus(o.id, "Out for Delivery")}
                  className="px-2 py-1 bg-blue-400 rounded"
                >
                  Out
                </button>
                <button
                  onClick={() => updateStatus(o.id, "Delivered")}
                  className="px-2 py-1 bg-green-500 rounded"
                >
                  Delivered
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
