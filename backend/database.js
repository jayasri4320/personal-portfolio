
const Database = require("better-sqlite3");
const path = require("path");
const fs = require("fs");

// Use Render persistent disk if configured.
// Otherwise, use the local backend folder.
const dataDirectory = process.env.DATA_DIR || __dirname;

// Create directory if it doesn't exist
if (!fs.existsSync(dataDirectory)) {
    fs.mkdirSync(dataDirectory, { recursive: true });
}

const dbPath = path.join(dataDirectory, "portfolio.db");

const db = new Database(dbPath);

console.log("Database connected successfully!");

// Projects table
db.prepare(`
    CREATE TABLE IF NOT EXISTS projects (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        technologies TEXT,
        github_link TEXT
    )
`).run();

// Contact messages table
db.prepare(`
    CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        message TEXT NOT NULL
    )
`).run();

module.exports = db;
