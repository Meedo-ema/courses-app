import { Navigate, Outlet, useLocation } from "react-router";
import useAuth from "../hooks/useAuth";

function ProtectedRoute() {
  const { loggedUser } = useAuth();
  const location = useLocation();

  if (!loggedUser) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}
export default ProtectedRoute;
