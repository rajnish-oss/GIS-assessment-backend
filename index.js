import express from 'express'
import initDB from './db.js';
import dotenv from 'dotenv';
import Route from './routes/main.js';
import cors from 'cors'
const app = express();
dotenv.config()

// Middleware to parse JSON body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors())
app.use('/api',Route );

// Start server
app.listen(8080, () => {
  console.log('Server listening on port 8080');
});
