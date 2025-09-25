import React, { useState, useEffect } from "react";
import { products as seed } from "../../data/products";

export default function ManageProducts() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("fo_products_v1")) || seed;
    setItems(stored);
  }, []);

  useEffect(
    () => localStorage.setItem("fo_products_v1", JSON.stringify(items)),
    [items]
  );

  const add = () => {
    const name = prompt("Name");
    if (!name) return;
    const category = prompt("Category") || "Misc";
    const price = Number(prompt("Price") || 100);
    const image =
      prompt("Image URL") || "https://source.unsplash.com/640x480/?food";
    setItems((prev) => [
      ...prev,
      { id: Date.now(), name, category, price, image },
    ]);
  };
  const remove = (id) => setItems((prev) => prev.filter((p) => p.id !== id));

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold">Products</h3>
        <button
          onClick={add}
          className="bg-blue-600 text-white px-3 py-1 rounded"
        >
          Add Product
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {items.map((p) => (
          <div key={p.id} className="bg-white p-3 rounded shadow flex gap-3">
            <img
              src={p.image}
              alt={p.name}
              className="w-24 h-24 object-cover rounded"
            />
            <div className="flex-1">
              <div className="font-semibold">{p.name}</div>
              <div className="text-sm text-gray-500">{p.category}</div>
              <div className="font-bold">₹{p.price}</div>
            </div>
            <div>
              <button onClick={() => remove(p.id)} className="text-red-500">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
