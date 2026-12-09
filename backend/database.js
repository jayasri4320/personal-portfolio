
const Database = require("better-sqlite3");

// Create or connect to database
const db = new Database("portfolio.db");

// Create Projects table
db.prepare(`
    CREATE TABLE IF NOT EXISTS projects (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        technologies TEXT,
        github_link TEXT
    )
`).run();

// Create Messages table
db.prepare(`
    CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        message TEXT NOT NULL
    )
`).run();

console.log("Database connected successfully!");

// Export database
module.exports = db;
