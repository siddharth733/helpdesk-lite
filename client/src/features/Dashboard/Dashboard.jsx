import { useNavigate } from "react-router";
import Tickets from "./Tickets";
import api from "../../api/api";

const Dashboard = () => {
  const navigate = useNavigate()
  const logout = async () => {
    try {
      await api.post("/auth/logout");
      window.location.reload()
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-2xl text-gray-800 font-bold mb-4">Dashboard</h1>
      <p>Welcome to the dashboard!</p>
      <button className="bg-red-500 text-white px-3 py-1" onClick={logout}>Logout</button>
      <Tickets />
    </div>
  );
};

export default Dashboard;
