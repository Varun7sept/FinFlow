import Transaction from "../models/transactionModel.js";
import { v4 as uuidv4 } from "uuid";
import { spawnSync } from "child_process";

/*
----------------------------------------------------
🧠 AI + Heuristic Fraud Detection Engine
----------------------------------------------------
We first use simple rule-based heuristics to compute
a base risk score, and then optionally call a Python
Isolation Forest model (if available) to refine the
risk prediction.
----------------------------------------------------
*/

const detectFraudHeuristics = (amount, paymentMethod, lastTxnTime) => {
  let riskScore = 0;

  // Rule 1: Unusually high amount
  if (amount > 50000) riskScore += 60;
  else if (amount > 20000) riskScore += 30;

  // Rule 2: High-risk methods
  const riskyMethods = ["credit_card", "net_banking"];
  if (riskyMethods.includes(paymentMethod)) riskScore += 20;

  // Rule 3: Too frequent transactions (<1 min apart)
  if (lastTxnTime) {
    const now = new Date();
    const diffMin = (now - new Date(lastTxnTime)) / (1000 * 60);
    if (diffMin < 1) riskScore += 30;
  }

  // Base classification
  if (riskScore > 70) return "High";
  if (riskScore > 40) return "Medium";
  return "Low";
};

// Optional: Call Python AI model for advanced risk scoring
const detectFraudAI = (amount, paymentMethod, intervalMins) => {
  try {
    const inputData = JSON.stringify({ amount, paymentMethod, intervalMins });

    // Run the Python AI script (fraud_model.py)
    const pythonProcess = spawnSync("python", ["./ai/fraud_model.py", inputData], {
      encoding: "utf-8",
    });

    if (pythonProcess.stdout) {
      const result = JSON.parse(pythonProcess.stdout.trim());
      return result.riskLevel || "Low";
    } else {
      return "Low"; // fallback
    }
  } catch (error) {
    console.warn("⚠️ Python AI model not available. Using heuristic fallback.");
    return "Low";
  }
};

/*
----------------------------------------------------
🚀 CREATE TRANSACTION (AI-Enhanced)
----------------------------------------------------
*/
export const createTransaction = async (req, res) => {
  try {
    const { amount, paymentMethod } = req.body;

    // Simulate transaction status
    const status = Math.random() > 0.2 ? "success" : "failed";

    // Get last transaction for time difference
    const lastTxn = await Transaction.findOne({ user: req.user._id }).sort({ createdAt: -1 });
    const lastTxnTime = lastTxn ? lastTxn.createdAt : null;

    const now = new Date();
    const intervalMins = lastTxnTime ? (now - new Date(lastTxnTime)) / (1000 * 60) : 10;

    // Step 1: Base rule-based risk detection
    let riskLevel = detectFraudHeuristics(amount, paymentMethod, lastTxnTime);

    // Step 2: Optional ML model prediction (refinement)
    const aiRisk = detectFraudAI(amount, paymentMethod, intervalMins);

    // Step 3: Combine heuristics and AI output
    if (aiRisk === "High" || riskLevel === "High") riskLevel = "High";
    else if (aiRisk === "Medium" || riskLevel === "Medium") riskLevel = "Medium";
    else riskLevel = "Low";

    // Create transaction record
    const transaction = await Transaction.create({
      user: req.user._id,
      amount,
      paymentMethod,
      status,
      referenceId: uuidv4(),
      riskLevel,
    });

    res.status(201).json({
      message: "Transaction created successfully",
      transaction,
    });
  } catch (error) {
    console.error("❌ Error creating transaction:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

/*
----------------------------------------------------
📊 FETCH USER TRANSACTIONS
----------------------------------------------------
*/
export const getUserTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      count: transactions.length,
      transactions,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
