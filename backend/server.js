
const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
    origin: "https://personal-portfolio-9-nm2e.onrender.com"
}));

app.use(express.json());

let messagesCollection;

app.get("/", (req, res) => {
    res.send("Portfolio Backend is Running!");
});

// Save contact messages in MongoDB
app.post("/contact", async (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({
            error: "Please fill in all fields."
        });
    }

    try {
        await messagesCollection.insertOne({
            name: name.trim(),
            email: email.trim(),
            message: message.trim(),
            createdAt: new Date()
        });

        res.status(201).json({
            success: true,
            message: "Message saved successfully!"
        });

    } catch (error) {
        console.error("MongoDB insert error:", error);

        res.status(500).json({
            error: "Unable to save message."
        });
    }
});

// Connect to MongoDB
async function startServer() {
    try {
        const client = new MongoClient(process.env.MONGODB_URI);

        await client.connect();

        const database = client.db("portfolio");

        messagesCollection = database.collection("messages");

        console.log("MongoDB connected successfully!");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("MongoDB connection failed:", error);
        process.exit(1);
    }
}

startServer();
