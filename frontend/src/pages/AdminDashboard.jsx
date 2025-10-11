import { useEffect, useState } from "react";
import api from "../services/api";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

export default function AdminDashboard({ onLogout }) {
  const [analytics, setAnalytics] = useState(null);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const analyticsRes = await api.get("/admin/analytics");
      const txnRes = await api.get("/admin/transactions");
      setAnalytics(analyticsRes.data);
      setTransactions(txnRes.data.transactions);
    };
    fetchData();
  }, []);

  if (!analytics) return <p>Loading analytics...</p>;

  const riskData = {
    labels: ["Low", "Medium", "High"],
    datasets: [
      {
        data: [
          analytics.riskSummary.Low,
          analytics.riskSummary.Medium,
          analytics.riskSummary.High,
        ],
        backgroundColor: ["#22c55e", "#eab308", "#ef4444"],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold text-blue-700">🧑‍💼 FinFlow Admin Dashboard</h1>
        <button
          onClick={onLogout}
          className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
        >
          Logout
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-md text-center">
          <p className="text-gray-500">Total Users</p>
          <p className="text-2xl font-semibold">{analytics.totalUsers}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md text-center">
          <p className="text-gray-500">Total Transactions</p>
          <p className="text-2xl font-semibold">{analytics.totalTransactions}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md text-center">
          <p className="text-gray-500">Revenue</p>
          <p className="text-2xl font-semibold">₹{analytics.totalRevenue}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md text-center">
          <p className="text-gray-500">Success Rate</p>
          <p className="text-2xl font-semibold">
            {(analytics.successRate * 100).toFixed(0)}%
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold mb-4 text-center text-red-600">
            AI Fraud Risk Overview
          </h2>
          <Pie data={riskData} />
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold mb-4 text-center text-blue-700">
            Platform Revenue Bar Chart
          </h2>
          <Bar
            data={{
              labels: ["Revenue"],
              datasets: [
                {
                  label: "Total Revenue (₹)",
                  data: [analytics.totalRevenue],
                  backgroundColor: "#3b82f6",
                },
              ],
            }}
          />
        </div>
      </div>

      {/* All Transactions Table */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-lg font-semibold text-blue-700 mb-4">
          All Transactions
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="py-2 px-4 border-b text-sm text-gray-700">User</th>
                <th className="py-2 px-4 border-b text-sm text-gray-700">Email</th>
                <th className="py-2 px-4 border-b text-sm text-gray-700">Amount</th>
                <th className="py-2 px-4 border-b text-sm text-gray-700">Method</th>
                <th className="py-2 px-4 border-b text-sm text-gray-700">Status</th>
                <th className="py-2 px-4 border-b text-sm text-gray-700">Risk</th>
                <th className="py-2 px-4 border-b text-sm text-gray-700">Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn) => (
                <tr key={txn._id} className="hover:bg-gray-50">
                  <td className="py-2 px-4 border-b text-sm">{txn.user.name}</td>
                  <td className="py-2 px-4 border-b text-sm text-gray-500">
                    {txn.user.email}
                  </td>
                  <td className="py-2 px-4 border-b text-sm">₹{txn.amount}</td>
                  <td className="py-2 px-4 border-b text-sm">{txn.paymentMethod}</td>
                  <td className="py-2 px-4 border-b text-sm">
                    {txn.status === "success" ? "✅ Success" : "❌ Failed"}
                  </td>
                  <td
                    className={`py-2 px-4 border-b text-sm font-semibold ${
                      txn.riskLevel === "High"
                        ? "text-red-600"
                        : txn.riskLevel === "Medium"
                        ? "text-yellow-600"
                        : "text-green-600"
                    }`}
                  >
                    {txn.riskLevel}
                  </td>
                  <td className="py-2 px-4 border-b text-sm text-gray-600">
                    {new Date(txn.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
