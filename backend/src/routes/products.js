const express = require('express');
const { pool, getStatus } = require('../db');

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const { rows } = await pool.query('SELECT * FROM products ORDER BY created_at DESC');
        res.json(rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

router.post('/', async (req, res) => {
    const { name, quantity, price } = req.body;

    if (!name)
        return res.status(400).json({ error: 'Name is required' });

    if (!quantity)
        return res.status(400).json({ error: 'Quantity is required' });

    if (!price)
        return res.status(400).json({ error: 'Price is required' });

    const status = getStatus(quantity);

    try {
        const results = await pool.query(
            `INSERT INTO products (name, quantity, price, status) VALUES ($1,$2,$3,$4) RETURNING *`,
            [name, quantity, price, status]
        );

        res.json(results.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send({ error: err.message });
    }
});

router.patch('/:id', async (req, res) => {
    const { id } = req.params;
    const { name, quantity, price } = req.body;

    if (!name)
        return res.status(400).json({ error: 'Name is required' });

    if (!quantity)
        return res.status(400).json({ error: 'Quantity is required' });

    if (!price)
        return res.status(400).json({ error: 'Price is required' });

    try {
        const results = await pool.query(`SELECT * FROM products WHERE id=$1`, [id]);

        if (results.rows.length === 0)
            return res.status(400).json({ error: 'Product not found' });

        const updated = {
            name: name || results.rows[0].name,
            quantity: quantity || results.rows[0].quantity,
            price: price || results.rows[0].price,
            status: getStatus(quantity || results.rows[0].quantity)
        };

        const result = await pool.query(
            `UPDATE products SET name=$1, quantity=$2, price=$3, status=$4 WHERE id=$5`,
            [updated.name, updated.quantity, updated.price, updated.status, id]
        );

        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send({ error: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    const { id } = req.params;

    try {
        await pool.query(`DELETE FROM products WHERE id=$1`, [id]);

        res.status(200).send();
    } catch (err) {
        console.error(err.message);
        res.status(500).send({ error: err.message });
    }
});

module.exports = router;