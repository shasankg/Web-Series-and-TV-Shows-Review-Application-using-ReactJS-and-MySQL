const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

// ✅ Correct Database Connection
const db = mysql.createConnection({
    host: 'localhost',  
    user: 'root',  // Change this if your MySQL username is different
    password: '1234',  // Change this to your MySQL password
    database: 'tvshows_db'  // Make sure this matches your database name
});

// ✅ Connect to MySQL
db.connect(err => {
    if (err) {
        console.error("❌ Database connection failed:", err);
        return;
    }
    console.log("✅ Database connected!");
});

// ✅ API: Get All TV Shows
app.get('/shows', (req, res) => {
    db.query("SELECT * FROM tv_shows", (err, result) => {
        if (err) return res.json({ error: err });
        res.json(result);
    });
});

// ✅ API: Get One TV Show by ID
app.get('/shows/:id', (req, res) => {
    db.query("SELECT * FROM tv_shows WHERE id = ?", [req.params.id], (err, result) => {
        if (err) return res.json({ error: err });
        res.json(result[0]);
    });
});

// ✅ Start the Server
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
