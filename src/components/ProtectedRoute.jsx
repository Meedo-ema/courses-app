import { Navigate } from "react-router";
import useAuth from "../hooks/useAuth";

function ProtectedRoute({ children }) {
  const { loggedUser } = useAuth();

  if (!loggedUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
export default ProtectedRoute;
