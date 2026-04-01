const db = require("../config/db");

exports.createProduct = (req, res) => {

    const { title, description, price, category, color, size, seller, reviews } = req.body;
    const image = req.file ? req.file.filename : null;
    const creator_id = req.user.id; // Assuming the user ID is available in the request object
    const sql = `
    INSERT INTO products (title, description, price, image, creator_id, category, color, size, seller, reviews )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    db.query(sql, [title, description, price, image, creator_id, category, color, size, seller, reviews], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "Product created",
            product_id: result.insertId
        });

    });

};

exports.getProducts = (req, res) => {

    const sql = "SELECT * FROM products";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);

    });

};
exports.getProductById = (req, res) => {

    const id = req.params.id;

    const sql = "SELECT * FROM products WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        if (result.length === 0) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(result[0]);

    });

};
exports.getProductById = (req, res) => {

    const id = req.params.id;

    const sql = "SELECT * FROM products WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        if (result.length === 0) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(result[0]);

    });

};
exports.getProductById = (req, res) => {

    const id = req.params.id;

    const sql = "SELECT * FROM products WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        if (result.length === 0) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(result[0]);

    });

};
exports.getProductById = (req, res) => {

    const id = req.params.id;

    const sql = "SELECT * FROM products WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        if (result.length === 0) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(result[0]);

    });

};
exports.getProductById = (req, res) => {

    const id = req.params.id;

    const sql = "SELECT * FROM products WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        if (result.length === 0) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(result[0]);

    });

};
exports.getProductById = (req, res) => {

    const id = req.params.id;

    const sql = "SELECT * FROM products WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        if (result.length === 0) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(result[0]);

    });

};