const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: "Vehicle", required: true },
  title: { type: String, required: true, trim: true },
  category: { type: String, enum: ["Fuel", "Insurance", "Repair", "Service", "Registration", "Accessories", "Other"], default: "Other" },
  amount: { type: Number, required: true, min: 0 },
  date: { type: Date, required: true, default: Date.now },
  notes: { type: String, default: "" }
}, { timestamps: true });
module.exports = mongoose.model("Expense", schema);
