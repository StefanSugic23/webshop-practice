import express from 'express';
import pool from './db.js';

const app = express();
const port = 3005;

app.use(express.json());
app.use(express.static('public'));


app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hej från bloggen!' });
});

app.get('/api/products', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM products ORDER BY id'
        );

        res.json(result.rows);

    } catch (error) {
        console.error('Error fetching products:', error);

        res.status(500).json({
            error: 'Could not fetch products from database'
        });
    }
});

app.get('/api/test-db', async (req, res) => {
    try {
        const result = await pool.query('SELECT current_database()');

        res.json({
            message: 'Database connection works!',
            database: result.rows[0].current_database
        });

    } catch (error) {
        console.error('DATABASE ERROR:', error.message);

        res.status(500).json({
            error: error.message
        });
    }
});

app.post('/api/cart/items', async (req, res) => {
    try {
        // Create cart if it doesn't exist
        await pool.query(
            `INSERT INTO carts (id)
             VALUES ($1)
             ON CONFLICT (id) DO NOTHING`,
            [req.body.cartId]
        );

        // Add product to cart
        const result = await pool.query(
            `INSERT INTO cart_items (cart_id, product_id, quantity)
             VALUES ($1, $2, 1)
             ON CONFLICT (cart_id, product_id)
             DO UPDATE SET quantity = cart_items.quantity + 1
             RETURNING *`,
            [req.body.cartId, req.body.productId]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {
        console.log(error.message);
        res.status(400).json({
            error: "Kunde inte lägga till produkten i varukorgen"
        });
    }
});

app.listen(port, () => {
  console.log('Servern körs på http://localhost:3005');
});

