import { Navigate, Outlet } from "react-router";
import useAuth from "../hooks/useAuth";

const GuestGuard = () => {
  const { user } = useAuth();
  return user ? <Navigate to="/" replace /> : <Outlet />;
}

export default GuestGuard;