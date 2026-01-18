const mongoose = require("mongoose");

const equipmentSchema = new mongoose.Schema({
  name: String,
  pricePerDay: Number,
  location: String,
  owner: String   // 👈 changed from ObjectId to String
});

module.exports = mongoose.model("Equipment", equipmentSchema);
