import { useEffect, useState } from "react";
import api from "../services/api";

export default function TransactionHistory() {
  const [transactions, setTransactions] = useState([]);
  const [filteredTxns, setFilteredTxns] = useState([]);
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterRisk, setFilterRisk] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");
  const [loading, setLoading] = useState(true);

  // Fetch transactions from backend
  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const res = await api.get("/payments/user");
      setTransactions(res.data.transactions);
      setFilteredTxns(res.data.transactions);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching transactions:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  // ---------------- FILTERING ----------------
  useEffect(() => {
    let filtered = [...transactions];

    if (filterStatus !== "all") {
      filtered = filtered.filter((txn) => txn.status === filterStatus);
    }

    if (filterRisk !== "all") {
      filtered = filtered.filter((txn) => txn.riskLevel === filterRisk);
    }

    if (sortOrder === "newest") {
      filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else {
      filtered.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    }

    setFilteredTxns(filtered);
  }, [filterStatus, filterRisk, sortOrder, transactions]);

  // ---------------- CSV DOWNLOAD ----------------
  const downloadCSV = () => {
    const header = [
      "Reference ID",
      "Amount",
      "Payment Method",
      "Status",
      "AI Risk",
      "Date",
    ];
    const rows = filteredTxns.map((txn) => [
      txn.referenceId,
      txn.amount,
      txn.paymentMethod,
      txn.status,
      txn.riskLevel,
      new Date(txn.createdAt).toLocaleString(),
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [header, ...rows].map((e) => e.join(",")).join("\n");

    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csvContent));
    const date = new Date().toISOString().slice(0, 19).replace(/:/g, "-");
    link.setAttribute("download", `finflow_transactions_${date}.csv`);
    document.body.appendChild(link);
    link.click();
  };

  // 🧠 Risk Level Badges
  const getRiskBadge = (level) => {
    const base = "px-2 py-1 text-xs rounded-full font-semibold";
    switch (level) {
      case "High":
        return `${base} bg-red-100 text-red-700 border border-red-400`;
      case "Medium":
        return `${base} bg-yellow-100 text-yellow-700 border border-yellow-400`;
      case "Low":
        return `${base} bg-green-100 text-green-700 border border-green-400`;
      default:
        return `${base} bg-gray-100 text-gray-600`;
    }
  };

  // 🧾 Status Badge
  const getStatusBadge = (status) => {
    const base = "px-2 py-1 text-xs rounded-full font-semibold";
    if (status === "success") return `${base} bg-green-100 text-green-700`;
    if (status === "failed") return `${base} bg-red-100 text-red-700`;
    return `${base} bg-gray-100 text-gray-600`;
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md mt-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
        <h2 className="text-lg font-semibold text-blue-700 mb-2 md:mb-0 flex items-center gap-2">
          🧾 Transaction History
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">
            AI Fraud Detection Enabled
          </span>
        </h2>

        {/* Controls */}
        <div className="flex flex-wrap gap-3">
          {/* Status Filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Status</option>
            <option value="success">Success</option>
            <option value="failed">Failed</option>
          </select>

          {/* Risk Filter */}
          <select
            value={filterRisk}
            onChange={(e) => setFilterRisk(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-red-400"
          >
            <option value="all">All Risk</option>
            <option value="Low">Low Risk</option>
            <option value="Medium">Medium Risk</option>
            <option value="High">High Risk</option>
          </select>

          {/* Sort Dropdown */}
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500"
          >
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </select>

          {/* Download Button */}
          <button
            onClick={downloadCSV}
            className="bg-green-600 text-white px-3 py-1 rounded-md text-sm hover:bg-green-700 transition"
          >
            ⬇ Download CSV
          </button>
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex justify-center py-8">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : filteredTxns.length === 0 ? (
        <p className="text-center text-gray-500">No transactions found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="py-2 px-4 border-b text-left text-sm font-medium text-gray-700">
                  Ref ID
                </th>
                <th className="py-2 px-4 border-b text-left text-sm font-medium text-gray-700">
                  Amount (₹)
                </th>
                <th className="py-2 px-4 border-b text-left text-sm font-medium text-gray-700">
                  Method
                </th>
                <th className="py-2 px-4 border-b text-left text-sm font-medium text-gray-700">
                  Status
                </th>
                <th className="py-2 px-4 border-b text-left text-sm font-medium text-gray-700">
                  AI Risk
                </th>
                <th className="py-2 px-4 border-b text-left text-sm font-medium text-gray-700">
                  Date
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredTxns.map((txn) => (
                <tr key={txn._id} className="hover:bg-gray-50">
                  <td className="py-2 px-4 border-b text-sm text-gray-700">
                    {txn.referenceId}
                  </td>
                  <td className="py-2 px-4 border-b text-sm text-gray-700">
                    ₹{txn.amount.toLocaleString()}
                  </td>
                  <td className="py-2 px-4 border-b text-sm capitalize text-gray-700">
                    {txn.paymentMethod.replace("_", " ")}
                  </td>
                  <td className="py-2 px-4 border-b text-sm">
                    <span className={getStatusBadge(txn.status)}>
                      {txn.status === "success" ? "✅ Success" : "❌ Failed"}
                    </span>
                  </td>
                  <td className="py-2 px-4 border-b text-sm">
                    <span
                      className={getRiskBadge(txn.riskLevel)}
                      title={`AI-detected risk: ${txn.riskLevel}`}
                    >
                      {txn.riskLevel}
                    </span>
                  </td>
                  <td className="py-2 px-4 border-b text-sm text-gray-600">
                    {new Date(txn.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
