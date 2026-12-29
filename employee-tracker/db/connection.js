// Import mysql
const mysql = require('mysql2');
require('dotenv').config();

// Connect to the database, using the settings in the .env file
const db = mysql.createConnection({
    host: 'localhost',
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

db.connect((err) => {
    if (err) {
        console.error('Error connecting to the database:', err.message);
        process.exit(1);
    }
});

module.exports = db;
