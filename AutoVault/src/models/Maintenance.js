const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: "Vehicle", required: true },
  title: { type: String, required: true, trim: true },
  serviceDate: { type: Date, required: true },
  nextDueDate: { type: Date },
  odometer: { type: Number, min: 0, default: 0 },
  cost: { type: Number, min: 0, default: 0 },
  provider: { type: String, default: "" },
  notes: { type: String, default: "" }
}, { timestamps: true });
module.exports = mongoose.model("Maintenance", schema);
