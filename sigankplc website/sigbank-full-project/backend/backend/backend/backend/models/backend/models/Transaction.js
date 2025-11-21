import mongoose from "mongoose";

const TransactionSchema = new mongoose.Schema({
  userId: String,
  type: String,
  amount: Number,
  description: String,
  date: { type: Date, default: Date.now }
});

export default mongoose.model("Transaction", TransactionSchema);
