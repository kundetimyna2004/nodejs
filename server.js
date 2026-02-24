const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ROUTES
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api", require("./routes/laptopRoutes"));
app.use("/api", require("./routes/mobileRoutes"));
app.use("/api", require("./routes/watchRoutes"));
app.use("/api/payment", require("./routes/paymentRoutes"));

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("MongoDB Connected ✅");
    app.listen(process.env.PORT || 5000, () => {
      console.log("Server Started 🚀");
    });
  })
  .catch((err) => {
    console.error("MongoDB Connection Failed ❌", err);
  });