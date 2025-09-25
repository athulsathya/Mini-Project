import React from "react";
import ProductCatalog from "./ProductCatalog";

export default function Home() {
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Welcome to FoodZone</h1>
      <p className="mb-6 text-gray-600">Fresh food delivered to your door.</p>
      <ProductCatalog />
    </div>
  );
}
