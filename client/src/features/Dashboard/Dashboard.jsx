import Tickets from "./Tickets";

const Dashboard = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-2xl text-gray-800 font-bold mb-4">Dashboard</h1>
      <p>Welcome to the dashboard!</p>

      <Tickets />
    </div>
  );
};

export default Dashboard;