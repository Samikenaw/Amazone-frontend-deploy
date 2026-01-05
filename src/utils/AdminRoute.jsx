import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

const AdminRoute = ({ children }) => {
  const { user, userData, loading } = useAuth();

  // ⏳ Wait until auth + Firestore role are loaded
  if (loading) return null;

  // 🔐 Not logged in
  if (!user) {
    return <Navigate to="/signin" replace />;
  }

  // 🚫 Not admin
  if (userData?.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  // ✅ Admin
  return children;
};

export default AdminRoute;
