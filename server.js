const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Aapki HTML files is folder mein honi chahiye
app.use(express.static(__dirname));
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'signup.html'));
});

// MySQL Connection (XAMPP setup ke liye)
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      // Default XAMPP user
    password: '',      // Default XAMPP password
    database: 'shifra_db' // Jo aapne phpMyAdmin mein banaya
});

db.connect(err => {
    if (err) {
        console.error('Database connection failed: ' + err.stack);
        return;
    }
    console.log('MySQL Connected for Shifra Project!');
});
// Signup API
app.post('/api/signup', (req, res) => {
    const { username, email, password } = req.body;
    const sql = "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";
    db.query(sql, [username, email, password], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ success: false, message: "Database Error" });
        }
        res.json({ success: true, message: "User Registered!" });
    });
});
// Login API
// Login API
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    const sql = "SELECT * FROM users WHERE username = ? AND password = ?";
    
    db.query(sql, [username, password], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ success: false, message: "Database Error" });
        }
        
        if (results.length > 0) {
            res.json({ success: true, message: "Login Successful!" });
        } else {
            res.status(401).json({ success: false, message: "Invalid Credentials" });
        }
    });
});
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    const sql = "SELECT * FROM users WHERE username = ? AND password = ?";
    
    db.query(sql, [username, password], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ success: false, message: "Database Error" });
        }
        
        if (results.length > 0) {
            res.json({ success: true, message: "Login Successful!" });
        } else {
            res.status(401).json({ success: false, message: "Invalid Credentials" });
        }
    });
});

// Server Listen (Port)
const PORT = 3000; 
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});