
const express = require('express');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Route trang chủ API
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to NOIRE API',
        status: 'success'
    });
});

// Route kiểm tra server
app.get('/api/health', (req, res) => {
    res.json({
        message: 'NOIRE Server is running',
        status: 'OK'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`NOIRE Server running at http://localhost:${PORT}`);
});
