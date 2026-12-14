import { Navigate, Outlet } from "react-router";
import useAuth from "../hooks/useAuth";

const AuthGuard = () => {
  const { user } = useAuth();
  return user ? <Outlet /> : <Navigate to="/register" replace />;
};

export default AuthGuard;