import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import { Activity, Users, Book, Database, Upload } from "lucide-react";

// Sample chart data
const trainingData = [
  { month: "Jan", Participants: 120, Sessions: 10 },
  { month: "Feb", Participants: 150, Sessions: 12 },
  { month: "Mar", Participants: 180, Sessions: 14 },
  { month: "Apr", Participants: 200, Sessions: 16 },
  { month: "May", Participants: 250, Sessions: 18 },
  { month: "Jun", Participants: 220, Sessions: 15 },
];

const ngoTrainedData = [
  { name: "Ravi Kumar", district: "Chennai", trainedOn: "First Aid" },
  { name: "Anjali Devi", district: "Madurai", trainedOn: "Flood Response" },
  { name: "Manoj", district: "Coimbatore", trainedOn: "Fire Safety" },
  { name: "Priya Sharma", district: "Salem", trainedOn: "Earthquake Rescue" },
];

export default function Ngo() {
  const [role, setRole] = useState(null); // "ngo" or "training"
  const [uploadedData, setUploadedData] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    participants: "",
    date: "",
  });

  const handleLogin = (selectedRole) => setRole(selectedRole);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpload = (e) => {
    e.preventDefault();
    if (
      !formData.name ||
      !formData.location ||
      !formData.participants ||
      !formData.date
    ) {
      alert("Please fill all fields!");
      return;
    }

    setUploadedData([...uploadedData, formData]);
    setFormData({ name: "", location: "", participants: "", date: "" });
  };

  // 🟩 LOGIN SCREEN
  if (!role) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white">
        <h1 className="text-4xl font-bold mb-6">NGO / TRAINING CENTRE PORTAL</h1>
        <p className="mb-8 text-gray-400">
          Restricted Area — Authorized Centers Only
        </p>
        <div className="flex space-x-6">
          <button
            onClick={() => handleLogin("ngo")}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg transition"
          >
            Login as NGO
          </button>
          <button
            onClick={() => handleLogin("training")}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition"
          >
            Login as Training Center
          </button>
        </div>
      </div>
    );
  }

  // 🟩 DASHBOARD VIEW
  return (
    <div className="min-h-screen bg-black text-white p-6 space-y-8">
      {/* Header */}
      <header className="bg-gray-800 text-white p-4 rounded-xl shadow flex items-center space-x-3">
        <Activity size={24} />
        <h1 className="text-xl font-bold">
          {role === "ngo"
            ? "NGO Operations Dashboard"
            : "Training Center Dashboard"}
        </h1>
      </header>

      {/* NGO Dashboard */}
      {role === "ngo" && (
        <>
          <div className="bg-gray-900 p-6 rounded-xl shadow">
            <h2 className="text-xl font-semibold mb-4 text-green-400">
              Trained Individuals Data
            </h2>
            <table className="w-full text-left border border-gray-700">
              <thead className="bg-gray-800 text-gray-300">
                <tr>
                  <th className="p-3">Name</th>
                  <th className="p-3">District</th>
                  <th className="p-3">Training</th>
                </tr>
              </thead>
              <tbody>
                {ngoTrainedData.map((person, idx) => (
                  <tr
                    key={idx}
                    className="border-t border-gray-700 hover:bg-gray-800"
                  >
                    <td className="p-3">{person.name}</td>
                    <td className="p-3">{person.district}</td>
                    <td className="p-3">{person.trainedOn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl shadow">
            <h2 className="text-xl font-semibold mb-4 text-green-400">
              Monthly Training Summary
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trainingData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="month" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="Participants"
                  stroke="#3B82F6"
                  strokeWidth={3}
                />
                <Line
                  type="monotone"
                  dataKey="Sessions"
                  stroke="#22C55E"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      {/* Training Center Dashboard */}
      {role === "training" && (
        <>
          <div className="bg-gray-900 p-6 rounded-xl shadow">
            <h2 className="text-xl font-semibold mb-4 text-green-400 flex items-center gap-2">
              <Upload size={20} /> Upload New Training Data
            </h2>
            <form
              onSubmit={handleUpload}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Training Program Name"
                className="p-3 rounded-md bg-gray-800 text-white border border-gray-700"
              />
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                placeholder="Location"
                className="p-3 rounded-md bg-gray-800 text-white border border-gray-700"
              />
              <input
                type="number"
                name="participants"
                value={formData.participants}
                onChange={handleInputChange}
                placeholder="Participants Count"
                className="p-3 rounded-md bg-gray-800 text-white border border-gray-700"
              />
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                className="p-3 rounded-md bg-gray-800 text-white border border-gray-700"
              />
              <button
                type="submit"
                className="col-span-1 md:col-span-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-md transition"
              >
                Upload Data
              </button>
            </form>
          </div>

          {uploadedData.length > 0 && (
            <div className="bg-gray-900 p-6 rounded-xl shadow">
              <h2 className="text-xl font-semibold mb-4 text-green-400">
                Uploaded Training Records
              </h2>
              <table className="w-full text-left border border-gray-700">
                <thead className="bg-gray-800 text-gray-300">
                  <tr>
                    <th className="p-3">Program</th>
                    <th className="p-3">Location</th>
                    <th className="p-3">Participants</th>
                    <th className="p-3">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {uploadedData.map((record, idx) => (
                    <tr
                      key={idx}
                      className="border-t border-gray-700 hover:bg-gray-800"
                    >
                      <td className="p-3">{record.name}</td>
                      <td className="p-3">{record.location}</td>
                      <td className="p-3">{record.participants}</td>
                      <td className="p-3">{record.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}
