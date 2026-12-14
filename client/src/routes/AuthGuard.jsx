import { Navigate, Outlet } from "react-router";
import useAuth from "../hooks/useAuth";

const AuthGuard = () => {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <h1 className="text-2xl text-gray-800 font-bold mb-4">Loading...</h1>
      </div>
    );
  }
  return user ? <Outlet /> : <Navigate to="/register" replace />;
};

export default AuthGuard;
