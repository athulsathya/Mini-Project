import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
import { useCart } from "../Context/CartContext";
import { useEffect, useState } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // total cart items (sum of all quantities)
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="bg-red-600 dark:bg-gray-900 text-white p-4 shadow-md">
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo + Links */}
        <div className="flex items-center gap-6">
          <Link to="/" className="font-bold text-2xl tracking-wide">
            🍴 FoodZone
          </Link>
          <Link
            to="/catalog"
            className="hidden md:inline hover:text-yellow-300 transition"
          >
            Menu
          </Link>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="rounded-full border border-white/50 bg-white text-red-600 dark:bg-gray-700 dark:text-white px-4 py-1.5 text-sm font-medium hover:scale-105 hover:bg-gray-100 dark:hover:bg-gray-600 transition"
          >
            {darkMode ? "🌙 Dark" : "☀️ Light"}
          </button>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative font-medium hover:text-yellow-300 transition"
          >
            Cart
            <span className="ml-2 bg-white text-red-600 dark:bg-yellow-400 dark:text-black px-2 rounded-full text-xs font-semibold shadow-sm">
              {totalItems}
            </span>
          </Link>

          {user ? (
            <>
              {user.role === "admin" && (
                <Link
                  to="/admin"
                  className="hidden md:inline font-medium hover:text-yellow-300 transition"
                >
                  Admin
                </Link>
              )}
              <button
                onClick={() => {
                  logout();
                  navigate("/");
                }}
                className="rounded-full bg-white text-red-600 dark:bg-gray-700 dark:text-white px-4 py-1.5 text-sm font-medium hover:scale-105 hover:bg-gray-100 dark:hover:bg-gray-600 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hidden md:inline font-medium hover:text-yellow-300 transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-white text-red-600 dark:bg-yellow-400 dark:text-black px-4 py-1.5 text-sm font-semibold shadow-sm hover:scale-105 transition"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
