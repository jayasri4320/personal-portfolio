
const express = require("express");
const cors = require("cors");
const path = require("path");
const db = require("./database");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, "../frontend")));

// Backend status
app.get("/api", (req, res) => {
    res.send("Portfolio Backend is Running!");
});

// Get all projects
app.get("/projects", (req, res) => {
    try {
        const projects = db.prepare("SELECT * FROM projects").all();
        res.json(projects);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Add a project
app.post("/projects", (req, res) => {
    try {
        const { title, description, technologies, github_link } = req.body;

        const result = db.prepare(`
            INSERT INTO projects
            (title, description, technologies, github_link)
            VALUES (?, ?, ?, ?)
        `).run(title, description, technologies, github_link);

        res.json({
            message: "Project added successfully!",
            id: result.lastInsertRowid
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Save contact messages
app.post("/contact", (req, res) => {
    try {
        const { name, email, message } = req.body;

        const result = db.prepare(`
            INSERT INTO messages (name, email, message)
            VALUES (?, ?, ?)
        `).run(name, email, message);

        res.json({
            message: "Message submitted successfully!",
            id: result.lastInsertRowid
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
