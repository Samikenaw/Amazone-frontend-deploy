import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext";

function ProtectedRoute({ children, message }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  /* ⏳ Wait for Firebase */
  if (loading) {
    return null; // or spinner if you want
  }

  /* 🔐 Not logged in → go to signin */
  if (!user) {
    return (
      <Navigate
        to="/signin" // ✅ lowercase & correct
        replace
        state={{
          from: location.pathname,
          message,
        }}
      />
    );
  }

  /* ✅ Logged in → allow access */
  return children;
}

export default ProtectedRoute;
