
const express = require("express");
const cors = require("cors");
const Database = require("better-sqlite3");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
    origin: [
        "https://personal-portfolio-5-j497.onrender.com"
    ]
}));

app.use(express.json());

const db = new Database("portfolio.db");

db.exec(`
    CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`);

app.get("/", (req, res) => {
    res.send("Portfolio Backend is Running!");
});

app.post("/contact", (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({
            error: "Please fill in all fields."
        });
    }

    try {
        const insert = db.prepare(`
            INSERT INTO messages (name, email, message)
            VALUES (?, ?, ?)
        `);

        insert.run(name.trim(), email.trim(), message.trim());

        res.status(201).json({
            success: true,
            message: "Message saved successfully!"
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Unable to save message."
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
