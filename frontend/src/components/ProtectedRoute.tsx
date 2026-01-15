import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; // your context hook
import type { JSX } from "react";

interface ProtectedRouteProps {
  children: JSX.Element;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (!loading && !isAuthenticated) {
    // Redirect to login if not authenticated
    return <Navigate to="/login" replace />;
  }

  return children; // render the protected page
};

export default ProtectedRoute;
