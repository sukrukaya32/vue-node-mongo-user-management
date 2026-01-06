const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB bağlantısı
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB bağlandı ✅"))
  .catch(err => console.error("MongoDB hatası:", err));

// Routes
app.use("/api/users", require("./routes/userRoutes"));

// Test endpoint
app.get("/", (req, res) => {
  res.send("Server çalışıyor 🚀");
});

// Server
app.listen(3000, () => {
  console.log("Server 3000 portunda çalışıyor");
});
