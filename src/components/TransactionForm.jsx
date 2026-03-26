import { useState } from "react";
import API from "../api";

export default function TransactionForm({ userId, onTransactionAdded }) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!amount || !category) {
      alert("Amount and category are required");
      return;
    }

    try {
      await API.post("/transaction", {
        user_id: userId,
        amount: parseFloat(amount),
        category,
        description,
        date: new Date().toISOString(),
      });

      alert("Transaction added successfully!");

      setAmount("");
      setCategory("");
      setDescription("");

      if (onTransactionAdded) {
        onTransactionAdded();
      }
    } catch (err) {
      console.error(err);
      alert("Error adding transaction");
    }
  };

  return (
    <>
      <h3>Add New Transaction</h3>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          type="text"
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">Add Transaction</button>
      </form>
    </>
  );
}