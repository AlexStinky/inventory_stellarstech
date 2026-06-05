require('dotenv').config();

const { Pool } = require('pg');

const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});

const init = async () => {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS products (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            quantity INTEGER NOT NULL DEFAULT 0,
            price NUMERIC(10,2) NOT NULL DEFAULT 0,
            status VARCHAR(20) NOT NULL DEFAULT 'in_stock',
            created_at TIMESTAMP DEFAULT NOW()
        )
    `);
};

const getStatus = (quantity) => {
    if (quantity === 0)
        return 'out_of_stock';
    else if (quantity < 10)
        return 'low_stock';
    else
        return 'in_stock';
};

module.exports = {
    init,
    pool,
    getStatus
}