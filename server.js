import express from 'express';
import pool from './db.js';

const app = express();
const port = 3005;


app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hej från bloggen!' });
});


app.listen(port, () => {
  console.log('Servern körs på http://localhost:3005');
});

