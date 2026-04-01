const crypto = require("crypto");
const db = require("../config/db");

exports.verifyPayment = (req, res) => {

    const {
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
        order_id
    } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
        .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
        .update(body.toString())
        .digest("hex");

    if (expectedSignature === razorpay_signature) {

        const sql = `
        INSERT INTO payments 
        (order_id, payment_method, payment_status, transaction_id)
        VALUES (?, ?, ?, ?)
        `;

        db.query(
            sql,
            [order_id, "razorpay", "success", razorpay_payment_id],
            (err) => {

                if (err) {
                    return res.status(500).json(err);
                }

                res.json({
                    message: "Payment verified successfully"
                });

            }
        );

    } else {

        res.status(400).json({
            message: "Payment verification failed"
        });

    }

};