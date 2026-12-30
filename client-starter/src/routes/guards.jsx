import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../features/auth/useAuth";
import Loader from "../components/ui/Loader";

export const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Loader />;
  if (!user) {
    return <Navigate to="/register" state={{ from: location }} replace />;
  }
  return children;
};

export const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <Loader />;
  if (!user || !["admin", "salesman", "editor"].includes(user.role)) {
    return <Navigate to="/" replace />;
  }
  return children;
};
