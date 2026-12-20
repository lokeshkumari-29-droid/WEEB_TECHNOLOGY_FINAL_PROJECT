const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: "Vehicle", required: true },
  date: { type: Date, required: true, default: Date.now },
  quantity: { type: Number, required: true, min: 0 },
  pricePerUnit: { type: Number, required: true, min: 0 },
  totalCost: { type: Number, required: true, min: 0 },
  odometer: { type: Number, min: 0, default: 0 },
  station: { type: String, default: "" }
}, { timestamps: true });
module.exports = mongoose.model("FuelRecord", schema);
