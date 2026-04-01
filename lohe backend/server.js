const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const paymentVerificationRoutes = require("./routes/paymentVerificationRoutes");
const productRoutes = require("./routes/productRoutes");

const app = express();

/* =========================
   GLOBAL MIDDLEWARE
========================= */

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

/* =========================
   API ROUTES
========================= */

app.use("/api/auth", authRoutes);
app.use("/api/payment", paymentVerificationRoutes);
app.use("/api/products", productRoutes);

/* =========================
   TEST ROUTE
========================= */

app.get("/", (req, res) => {
  res.send("Lohe Backend Running");
});

/* =========================
   SERVER START
========================= */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});