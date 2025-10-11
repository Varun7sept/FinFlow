import { useState } from "react";
import api from "../services/api";

export default function CreatePayment({ onPaymentCreated }) {
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("upi");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/payments/create", {
        amount: parseFloat(amount),
        paymentMethod: method,
      });
      setMessage(`✅ Payment ${res.data.transaction.status.toUpperCase()}!`);
      onPaymentCreated(); // refresh dashboard
      setAmount("");
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to create payment.");
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md w-full md:w-2/3 lg:w-1/2 mx-auto mb-8">
      <h2 className="text-xl font-semibold text-center text-blue-700 mb-4">
        💳 Create Simulated Payment
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Amount (₹)
          </label>
          <input
            type="number"
            min="1"
            required
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Payment Method
          </label>
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
          >
            <option value="upi">UPI</option>
            <option value="credit_card">Credit Card</option>
            <option value="debit_card">Debit Card</option>
            <option value="net_banking">Net Banking</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          Simulate Payment
        </button>
      </form>

      {message && (
        <p
          className={`text-center mt-4 font-medium ${
            message.includes("✅") ? "text-green-600" : "text-red-600"
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
