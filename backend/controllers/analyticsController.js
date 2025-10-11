import Transaction from "../models/transactionModel.js";

// ---------------- PAYMENT SUMMARY ----------------
export const getPaymentSummary = async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user._id });

    const totalTransactions = transactions.length;
    const totalRevenue = transactions
      .filter((t) => t.status === "success")
      .reduce((sum, t) => sum + t.amount, 0);

    const successCount = transactions.filter((t) => t.status === "success").length;
    const successRate = totalTransactions > 0 ? successCount / totalTransactions : 0;

    res.status(200).json({
      totalTransactions,
      totalRevenue,
      successRate: successRate.toFixed(2),
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ---------------- METHOD BREAKDOWN ----------------
export const getMethodBreakdown = async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user._id });

    const methodBreakdown = transactions.reduce((acc, t) => {
      acc[t.paymentMethod] = (acc[t.paymentMethod] || 0) + 1;
      return acc;
    }, {});

    res.status(200).json({ methodBreakdown });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
