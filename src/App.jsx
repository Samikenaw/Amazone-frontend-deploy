import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./Pages/Layout";
import LandingPage from "./Pages/LandingPage";
import CategoryPage from "./Pages/CategoryPage/CategoryPage";
import ProductPage from "./Pages/productpage/ProductPage";
import CartPage from "./Pages/Cartpage/CartPage";
import CheckoutPage from "./Pages/CheckoutPage/CheckoutPage";
import OrdersPage from "./Pages/OrdersPage/OrdersPage";
import SignIn from "./Pages/SignIn/SignIn";

import { CartProvider } from "./utils/CartContext";
import { AuthProvider } from "./utils/AuthContext";
import ProtectedRoute from "./utils/ProtectedRoute";
import AdminRoute from "./utils/AdminRoute";
import AdminOrdersPage from "./Pages/Admin/AdminOrdersPage";

import "./app.css";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
<Route path="/" element={<Layout />}>
  <Route index element={<LandingPage />} />
  <Route path="category/:categoryName" element={<CategoryPage />} />
  <Route path="product/:productId" element={<ProductPage />} />

  <Route
    path="cart"
    element={
      <ProtectedRoute message="Please sign in to view your cart">
        <CartPage />
      </ProtectedRoute>
    }
  />

  <Route
    path="checkout"
    element={
      <ProtectedRoute message="Please sign in to proceed to checkout">
        <CheckoutPage />
      </ProtectedRoute>
    }
  />

  <Route
    path="orders"
    element={
      <ProtectedRoute message="Please sign in to view your orders">
        <OrdersPage />
      </ProtectedRoute>
    }
  />

  {/* 🔐 ADMIN */}
  <Route
    path="admin/orders"
    element={
      <AdminRoute>
        <AdminOrdersPage />
      </AdminRoute>
    }
  />
</Route>


            {/* SIGN IN */}
            <Route path="/signin" element={<SignIn />} />

            {/* FALLBACK */}
            <Route path="*" element={<Navigate to="/" />} />

          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
