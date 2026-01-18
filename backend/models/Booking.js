const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  equipmentName: String,
  userEmail: String,
  status: {
    type: String,
    default: "Booked"
  }
});

module.exports = mongoose.model("Booking", bookingSchema);
