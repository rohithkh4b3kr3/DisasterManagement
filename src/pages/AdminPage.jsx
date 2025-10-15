import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";
import { AlertTriangle, Activity, Map, Database } from "lucide-react";

// === Sample Data ===
const disasterTrend = [
  { month: "Jan", Floods: 10, Earthquakes: 2, Fires: 5 },
  { month: "Feb", Floods: 8, Earthquakes: 1, Fires: 7 },
  { month: "Mar", Floods: 12, Earthquakes: 3, Fires: 6 },
  { month: "Apr", Floods: 15, Earthquakes: 1, Fires: 9 },
  { month: "May", Floods: 20, Earthquakes: 4, Fires: 12 },
  { month: "Jun", Floods: 25, Earthquakes: 3, Fires: 10 },
];

const resourceData = [
  { name: "Relief Materials", value: 40 },
  { name: "Medical Aid", value: 25 },
  { name: "Shelter Setup", value: 20 },
  { name: "Transportation", value: 15 },
];

const COLORS = ["#22C55E", "#3B82F6", "#F59E0B", "#EF4444"];

const stateImpactData = [
  { state: "Assam", Floods: 15, Earthquakes: 2, Fires: 4 },
  { state: "Bihar", Floods: 10, Earthquakes: 1, Fires: 3 },
  { state: "Gujarat", Floods: 4, Earthquakes: 3, Fires: 7 },
  { state: "Tamil Nadu", Floods: 6, Earthquakes: 0, Fires: 5 },
  { state: "Maharashtra", Floods: 5, Earthquakes: 2, Fires: 8 },
];

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const handleLogin = () => setIsLoggedIn(true);

  // 🟩 LOGIN SCREEN
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white">
        <h1 className="text-4xl font-bold mb-6">Admin Access</h1>
        <p className="mb-6 text-gray-400">Restricted Area — Authorized Personnel Only</p>
        <button
          onClick={handleLogin}
          className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg transition"
        >
          Login as Admin
        </button>
      </div>
    );
  }

  // 🟩 DASHBOARD
  return (
    <div className="min-h-screen bg-black text-white p-6 space-y-8">
      {/* Header */}
      <header className="bg-gray-800 text-white p-4 rounded-xl shadow flex items-center space-x-3">
        <Activity size={24} />
        <h1 className="text-xl font-bold">Disaster Management Admin Dashboard</h1>
      </header>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Active Alerts", value: "12", icon: <AlertTriangle />, color: "bg-red-500" },
          { title: "Volunteers On Duty", value: "1,240", icon: <Activity />, color: "bg-blue-500" },
          { title: "Relief Camps Open", value: "56", icon: <Database />, color: "bg-green-500" },
        ].map((stat, idx) => (
          <div key={idx} className="bg-gray-900 p-6 rounded-xl shadow flex items-center space-x-4">
            <div className={`p-4 rounded-full text-white ${stat.color}`}>{stat.icon}</div>
            <div>
              <h3 className="text-gray-400 text-sm">{stat.title}</h3>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Disaster Trends */}
        <div className="bg-gray-900 p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4 text-green-400">Monthly Disaster Trends</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={disasterTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="month" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="Floods" stroke="#3B82F6" strokeWidth={3} />
              <Line type="monotone" dataKey="Earthquakes" stroke="#EF4444" strokeWidth={3} />
              <Line type="monotone" dataKey="Fires" stroke="#F59E0B" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Resource Allocation */}
        <div className="bg-gray-900 p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4 text-green-400">Resource Allocation Overview</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={resourceData} dataKey="value" nameKey="name" outerRadius={100} label>
                {resourceData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Statewise Impact */}
      <div className="bg-gray-900 p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4 text-green-400">Statewise Disaster Impact</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={stateImpactData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
            <XAxis dataKey="state" stroke="#888" />
            <YAxis stroke="#888" />
            <Tooltip />
            <Legend />
            <Bar dataKey="Floods" fill="#3B82F6" />
            <Bar dataKey="Earthquakes" fill="#EF4444" />
            <Bar dataKey="Fires" fill="#F59E0B" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ✅ Chennai Flood Map Only */}
      <div className="bg-gray-900 p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4 flex items-center space-x-2 text-green-400">
          <Map size={20} />
          <span>Flood Risk Map</span>
        </h2>

        <div className="w-full flex justify-center">
          <iframe
            src="https://oer.enviraj.com/maps/chennai-flood-risk-map.html"
            title="Chennai Flood Risk Map"
            className="w-250 h-[500px] rounded-xl border-0 shadow-lg"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
}
