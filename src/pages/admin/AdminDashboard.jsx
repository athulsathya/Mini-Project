import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div className="container mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>
      <div className="flex gap-4">
        <Link
          to="/admin/products"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Manage Products
        </Link>
        <Link
          to="/admin/orders"
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Manage Orders
        </Link>
        <Link
          to="/admin/users"
          className="bg-purple-600 text-white px-4 py-2 rounded"
        >
          Manage Users
        </Link>
      </div>
    </div>
  );
}
