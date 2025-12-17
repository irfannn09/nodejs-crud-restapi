import db from '../config/db.js';

// Ambil semua produk
export const getAllProducts = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT p.*, c.name as category_name FROM products p JOIN categories c ON p.category_id = c.id');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Tambah produk
export const createProduct = async (req, res) => {
    const { category_id, name, price } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO products (category_id, name, price) VALUES (?, ?, ?)',
            [category_id, name, price]
        );
        res.status(201).json({ id: result.insertId, message: "Produk berhasil ditambah" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update produk
export const updateProduct = async (req, res) => {
    const { id } = req.params;
    const { category_id, name, price } = req.body;
    try {
        await db.query(
            'UPDATE products SET category_id=?, name=?, price=? WHERE id=?',
            [category_id, name, price, id]
        );
        res.json({ message: "Produk berhasil diupdate" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Hapus produk
export const deleteProduct = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM products WHERE id=?', [id]);
        res.json({ message: "Produk berhasil dihapus" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};