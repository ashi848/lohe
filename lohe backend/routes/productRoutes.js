const express = require("express");
const router = express.Router();

const authenticateToken = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const productController = require("../controllers/productController");


// CREATE PRODUCT
router.post(
  "/create",
  authenticateToken,
  upload.single("image"),
  productController.createProduct
);


// GET ALL PRODUCTS
router.get(
  "/",
  productController.getProducts
);


// GET SINGLE PRODUCT
router.get(
  "/:id",
  productController.getProductById
);


module.exports = router;