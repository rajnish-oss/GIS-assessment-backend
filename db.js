import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();


// You can also use createPool if you want pooled connections
async function initDB() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: process.env.DB_PASSWORD,
    database: 'mydatabase'
  });

  console.log('Connected to MySQL (promise).');

  // Run your CREATE TABLE at startup
  const createProductsTableSQL = `
    CREATE TABLE IF NOT EXISTS Products (
      product_id INT AUTO_INCREMENT PRIMARY KEY,
      product_name VARCHAR(100) NOT NULL,
      product_desc TEXT,
      status ENUM('Draft','Published','Archived') DEFAULT 'Draft',
      created_by VARCHAR(50) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `;

  await connection.query(createProductsTableSQL);
  console.log('Products table is ready.');

  return connection;
}

export default initDB;
