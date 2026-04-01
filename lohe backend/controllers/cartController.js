const db = require("../config/db");

exports.addToCart = (req, res) => {

    const { user_id, product_id, quantity } = req.body;

    const sql = `
    INSERT INTO cart (user_id, product_id, quantity)
    VALUES (?, ?, ?)
    `;

    db.query(sql, [user_id, product_id, quantity], (err) => {

        if (err) return res.status(500).json(err);

        res.json({ message: "Added to cart" });

    });

};

exports.getCart = (req, res) => {

    const { user_id } = req.params;

    const sql = `
    SELECT * FROM cart
    JOIN products ON cart.product_id = products.id
    WHERE cart.user_id = ?
    `;

    db.query(sql, [user_id], (err, result) => {

        if (err) return res.status(500).json(err);

        res.json(result);

    });

};