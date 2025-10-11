import Transaction from "../models/transactionModel.js";
import User from "../models/userModel.js";

// 🧾 Get all transactions with user details
export const getAllTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find()
      .populate("user", "name email role")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: transactions.length,
      transactions,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// 📊 Get platform-wide analytics
export const getPlatformAnalytics = async (req, res) => {
  try {
    const allTxns = await Transaction.find();

    const totalRevenue = allTxns
      .filter((txn) => txn.status === "success")
      .reduce((sum, txn) => sum + txn.amount, 0);

    const successCount = allTxns.filter((txn) => txn.status === "success").length;
    const failCount = allTxns.length - successCount;

    const riskSummary = { Low: 0, Medium: 0, High: 0 };
    allTxns.forEach((txn) => {
      riskSummary[txn.riskLevel] = (riskSummary[txn.riskLevel] || 0) + 1;
    });

    const totalUsers = await User.countDocuments();

    res.status(200).json({
      totalUsers,
      totalTransactions: allTxns.length,
      totalRevenue,
      successRate: (successCount / allTxns.length) || 0,
      failCount,
      riskSummary,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
