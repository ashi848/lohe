const Stripe = require("stripe");
const stripe = Stripe(process.env.STRIPE_SECRET);

exports.createPayment = async (req, res) => {

    const { amount } = req.body;

    const paymentIntent = await stripe.paymentIntents.create({
        amount: amount,
        currency: "usd"
    });

    res.json({
        clientSecret: paymentIntent.client_secret
    });

};