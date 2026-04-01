const authenticateToken = require("../middleware/authMiddleware");
const express = require("express");
const router = express.Router();
const cartController = require("../controllers/cartController");

router.post("/add", authenticateToken, cartController.addToCart);

router.get("/:user_id", authenticateToken, cartController.getCart);

module.exports = router;