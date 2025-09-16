import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const username = location.state?.username || "User";

  const [stats, setStats] = useState(null);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleLogout = () => {
    navigate("/login");
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:5000/dashboard");
        const data = await response.json();
        setStats(data.stats);
        setActivities(data.activities);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-xl">Loading Dashboard...</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-blue-700 text-white flex flex-col p-5">
        <h2 className="text-2xl font-bold mb-6">My Dashboard</h2>
        <nav className="flex flex-col gap-4">
          <button className="hover:bg-blue-600 p-2 rounded">🏠 Home</button>
          <button className="hover:bg-blue-600 p-2 rounded">📊 Analytics</button>
          <button className="hover:bg-blue-600 p-2 rounded">⚙️ Settings</button>
        </nav>
        <button
          onClick={handleLogout}
          className="mt-auto bg-red-500 hover:bg-red-600 p-2 rounded"
        >
          🚪 Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 overflow-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Welcome, {username} 👋</h1>
          <input
            type="text"
            placeholder="🔍 Search..."
            className="border p-2 rounded"
          />
        </div>

        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white p-4 rounded shadow">
              <h3 className="text-lg font-semibold">Users</h3>
              <p className="text-2xl font-bold">{stats.users}</p>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <h3 className="text-lg font-semibold">Revenue</h3>
              <p className="text-2xl font-bold">${stats.revenue}</p>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <h3 className="text-lg font-semibold">Performance</h3>
              <p className="text-2xl font-bold">{stats.performance}%</p>
            </div>
          </div>
        )}

        {/* Recent Activity */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
          <ul className="space-y-3">
            {activities.map((activity, index) => (
              <li key={index} className="border-b pb-2">
                {activity}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
