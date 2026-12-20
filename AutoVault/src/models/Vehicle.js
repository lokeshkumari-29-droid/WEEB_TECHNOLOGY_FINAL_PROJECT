const mongoose = require("mongoose");
const vehicleSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  nickname: { type: String, trim: true, required: true },
  make: { type: String, trim: true, required: true },
  model: { type: String, trim: true, required: true },
  year: { type: Number, required: true, min: 1900, max: 2100 },
  registration: { type: String, trim: true, uppercase: true, default: "" },
  type: { type: String, enum: ["Car", "Bike", "SUV", "Other"], default: "Car" },
  fuelType: { type: String, enum: ["Petrol", "Diesel", "Electric", "Hybrid", "Other"], default: "Petrol" },
  odometer: { type: Number, min: 0, default: 0 },
  imageUrl: { type: String, default: "" },
  notes: { type: String, default: "" }
}, { timestamps: true });
module.exports = mongoose.model("Vehicle", vehicleSchema);
