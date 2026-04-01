const express = require("express");
const router = express.Router();

const paymentVerificationController =
require("../controllers/paymentVerificationController");

router.post(
    "/verify",
    paymentVerificationController.verifyPayment
);

module.exports = router;