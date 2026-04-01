const db = require("../config/db");

exports.createOrder = (req, res) => {

    const { user_id, total } = req.body;

    const sql = `
    INSERT INTO orders (user_id, total)
    VALUES (?, ?)
    `;

    db.query(sql, [user_id, total], (err, result) => {

        if (err) return res.status(500).json(err);

        res.json({
            message: "Order created",
            order_id: result.insertId
        });

    });

};