import React from "react";
import "./app.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./Context/AuthContext";
import { CartProvider } from "./Context/CartContext";
import { StoreProvider } from "./Context/StoreContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProductCatalog from "./pages/ProductCatalog";
import CartPage from "./pages/CartPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import OrdersPage from "./pages/OrdersPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageProducts from "./pages/admin/ManageProducts";
import ManageOrders from "./pages/admin/ManageOrders";
import ManageUsers from "./pages/admin/ManageUsers";

function Protected({ children, adminOnly }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (adminOnly && user.role !== "admin") return <Navigate to="/" />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <StoreProvider>
          <Router>
            <div className="min-h-screen flex flex-col">
              <Navbar />
              <div className="flex-1 py-6">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/catalog" element={<ProductCatalog />} />
                  <Route path="/cart" element={<CartPage />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route
                    path="/orders"
                    element={
                      <Protected>
                        <OrdersPage />
                      </Protected>
                    }
                  />

                  <Route
                    path="/admin"
                    element={
                      <Protected adminOnly>
                        <AdminDashboard />
                      </Protected>
                    }
                  />
                  <Route
                    path="/admin/products"
                    element={
                      <Protected adminOnly>
                        <ManageProducts />
                      </Protected>
                    }
                  />
                  <Route
                    path="/admin/orders"
                    element={
                      <Protected adminOnly>
                        <ManageOrders />
                      </Protected>
                    }
                  />
                  <Route
                    path="/admin/users"
                    element={
                      <Protected adminOnly>
                        <ManageUsers />
                      </Protected>
                    }
                  />
                </Routes>
              </div>
            </div>
          </Router>
        </StoreProvider>
      </CartProvider>
    </AuthProvider>
  );
}
