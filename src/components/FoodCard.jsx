import { useCart } from "../Context/CartContext";

export default function FoodCard({ product }) {
  const { addToCart } = useCart();
  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col">
      <img
        src={product.image}
        alt={product.name}
        className="h-40 w-full object-cover rounded"
      />
      <h3 className="mt-3 font-semibold">{product.name}</h3>
      <p className="text-sm text-gray-500">{product.category}</p>
      <div className="mt-auto flex items-center justify-between">
        <div className="font-bold">₹{product.price}</div>
        <button
          onClick={() => addToCart(product)}
          className="bg-red-600 text-white px-3 py-1 rounded"
        >
          Add
        </button>
      </div>
    </div>
  );
}
