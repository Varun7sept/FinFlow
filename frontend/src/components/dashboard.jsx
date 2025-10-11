import { useEffect, useState } from "react";
import api from "../services/api";
import { Pie, Bar } from "react-chartjs-2";
import TransactionHistory from "./TransactionHistory"; // 🆕
import CreatePayment from "./CreatePayment"; // 🆕
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from "chart.js";

// Register Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

export default function Dashboard({ onLogout }) {
  const [summary, setSummary] = useState(null);
  const [methods, setMethods] = useState({});

  // Fetch analytics data
  const fetchData = async () => {
    try {
      const summaryRes = await api.get("/analytics/summary");
      setSummary(summaryRes.data);

      const methodRes = await api.get("/analytics/methods");
      setMethods(methodRes.data.methodBreakdown);
    } catch (error) {
      console.error("Failed to load analytics:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Pie chart data (Payment Method Breakdown)
  const pieData = {
    labels: Object.keys(methods),
    datasets: [
      {
        data: Object.values(methods),
        backgroundColor: ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"],
      },
    ],
  };

  // Bar chart data (Total Revenue)
  const barData = {
    labels: ["Revenue"],
    datasets: [
      {
        label: "Total Revenue (₹)",
        data: [summary?.totalRevenue || 0],
        backgroundColor: "#3b82f6",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {/* Header */}
      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold text-blue-700">💳 FinFlow Dashboard</h1>
        <button
          onClick={onLogout}
          className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>

      {/* Create Payment Form */}
      <CreatePayment onPaymentCreated={fetchData} />

      {/* Analytics Section */}
      {summary ? (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <p className="text-gray-500">Total Transactions</p>
              <p className="text-2xl font-semibold">{summary.totalTransactions}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <p className="text-gray-500">Total Revenue</p>
              <p className="text-2xl font-semibold">₹{summary.totalRevenue}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <p className="text-gray-500">Success Rate</p>
              <p className="text-2xl font-semibold">
                {(summary.successRate * 100).toFixed(0)}%
              </p>
            </div>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h2 className="text-lg font-semibold mb-4 text-center text-blue-700">
                Payment Method Breakdown
              </h2>
              <Pie data={pieData} />
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <h2 className="text-lg font-semibold mb-4 text-center text-blue-700">
                Total Revenue Overview
              </h2>
              <Bar data={barData} />
            </div>
          </div>

          {/* 🆕 Transaction History Table */}
          <TransactionHistory />
        </>
      ) : (
        <p className="text-center text-gray-600 mt-10">Loading analytics...</p>
      )}
    </div>
  );
}
