
const express = require("express");
const cors = require("cors");

const db = require("./database");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Portfolio Backend is Running!");
});

// Get all projects
app.get("/projects", (req, res) => {
    const projects = db.prepare(
        "SELECT * FROM projects"
    ).all();

    res.json(projects);
});

// Add project
app.post("/projects", (req, res) => {
    const {
        title,
        description,
        technologies,
        github_link
    } = req.body;

    if (!title) {
        return res.status(400).json({
            error: "Project title is required"
        });
    }

    const result = db.prepare(`
        INSERT INTO projects
        (title, description, technologies, github_link)
        VALUES (?, ?, ?, ?)
    `).run(
        title,
        description,
        technologies,
        github_link
    );

    res.json({
        message: "Project added successfully!",
        id: result.lastInsertRowid
    });
});

// Save contact message
app.post("/contact", (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({
            error: "All fields are required"
        });
    }

    db.prepare(`
        INSERT INTO messages (name, email, message)
        VALUES (?, ?, ?)
    `).run(name, email, message);

    res.json({
        message: "Message sent successfully!"
    });
});

// Start server
app.listen(5000, () => {
    console.log("Database connected successfully!");
    console.log("Server running on port 5000");
});
