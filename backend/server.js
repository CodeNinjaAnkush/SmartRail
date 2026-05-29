const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

// DATABASE
const connectDB = require("./config/db");

// IMPORT ROUTES
const authRoutes = require("./routes/authRoutes");

// CONFIG
dotenv.config();

// CONNECT DATABASE
connectDB();

// APP
const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Backend Running");
});

// AUTH ROUTES
app.use("/api/auth", authRoutes);

// PORT
const PORT = process.env.PORT || 5000;

// SERVER
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});