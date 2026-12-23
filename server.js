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

app.listen(port, () => {
  console.log('Servern körs på http://localhost:3005');
});

