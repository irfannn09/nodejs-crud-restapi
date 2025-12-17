// Menggunakan import (ES Modules)
import express from 'express';
import dotenv from 'dotenv';

// Import Routes (Pastikan pakai akhiran .js)
import categoryRoutes from './routes/categoryRoutes.js';
import productRoutes from './routes/productRoutes.js';

// Konfigurasi dotenv
dotenv.config();

const app = express();

// Middleware agar server bisa membaca JSON dari Body (Postman)
app.use(express.json());

// Menggunakan Routes
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);

// Root route untuk cek server
app.get('/', (req, res) => {
    res.send('API Node.js Berhasil Dijalankan!');
});

// Port diambil dari .env atau default ke 3000
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});