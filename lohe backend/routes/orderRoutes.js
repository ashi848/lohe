const authenticateToken = require("../middleware/authMiddleware");
const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");

router.post("/create", authenticateToken, orderController.createOrder);

module.exports = router;