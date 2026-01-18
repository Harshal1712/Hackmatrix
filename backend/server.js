const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Models
const Equipment = require("./models/Equipment");

// API Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/equipment", require("./routes/equipmentRoutes"));
app.use("/api/bookings", require("./routes/bookingRoutes"));

// Dummy data route (TEMPORARY)
app.get("/add-dummy", async (req, res) => {
  await Equipment.insertMany([
    { name: "Tractor", pricePerDay: 1200, location: "Pune", owner: "Owner A" },
    { name: "Harvester", pricePerDay: 2500, location: "Nashik", owner: "Owner B" },
    { name: "Rotavator", pricePerDay: 800, location: "Kolhapur", owner: "Owner C" }
  ]);
  res.send("Dummy data added");
});

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Test route
app.get("/", (req, res) => {
  res.send("AgroRent Backend Running");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
