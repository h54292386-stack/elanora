import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

export default function UserProtectedRoute({ children, redirectTo = "/" }) {
  const { user } = useContext(AppContext);

  if (!user) return <Navigate to="/login" replace />;

  if (user.role === "admin") return <Navigate to="/" replace />;

  return children;
}
