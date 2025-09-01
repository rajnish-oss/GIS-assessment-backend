import initDB from "./db.js";
const db = await initDB();

export const CreateTable = async (req, res) => {
    const { product_name, product_desc, status, created_by } = req.body;
    if (!product_name || !created_by) {
      return res.status(400).json({ error: 'product_name and created_by are required' });
    }

    try {
      const sql = `
        INSERT INTO Products (product_name, product_desc, status, created_by)
        VALUES (?, ?, ?, ?)
      `;
      const [result] = await db.query(sql, [
        product_name,
        product_desc || null,
        status || 'Draft',
        created_by,
      ]);
      res.status(201).json({ message: 'Product created', product_id: result.insertId });
    } catch (err) {
      console.error('Error adding product:', err);
      res.status(500).json({ error: 'Database error' });
    }
}

export const UpdateTable = async(req,res) => {
     const { id } = req.params;
    const { product_name, product_desc, status } = req.body;
    console.log(req.body)

    try {
      const sql = `
        UPDATE Products
        SET product_name = ?, product_desc = ?, status = ?, updated_at = CURRENT_TIMESTAMP
        WHERE product_id = ?
      `;
      const [result] = await db.query(sql, [
        product_name,
        product_desc,
        status,
        id,
      ]);

      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Product not found' });
      }
      res.json({ message: 'Product updated' });
    } catch (err) {
      console.error('Error updating product:', err);
      res.status(500).json({ error: 'Database error' });
    }
}

export const DeleteTable = async(req,res) => {
    const { id } = req.params;

    try {
      const [result] = await db.query('DELETE FROM Products WHERE product_id = ?', [id]);
      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Product not found' });
      }
      res.json({ message: 'Product deleted' });
    } catch (err) {
      console.error('Error deleting product:', err);
      res.status(500).json({ error: 'Database error' });
    }
}

export const GetTable = async(req,res) => {
    try {
      const [rows] = await db.query('SELECT * FROM Products');
      res.json(rows);
    } catch (err) {
      console.error('Error fetching products:', err);
      res.status(500).json({ error: 'Database error' });
    }
}