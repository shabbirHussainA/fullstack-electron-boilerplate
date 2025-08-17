const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Sample route
app.get('/api/test', (req, res) => {
    res.json({ message: 'Express server is running!' });
});

// Export the Express API
module.exports = app;