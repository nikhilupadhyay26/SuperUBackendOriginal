// Node / Express example (backend)
require('dotenv').config();
const express = require('express');
const Groq = require('groq-sdk');

const app = express();
const PORT = process.env.PORT || 8004;

// Middleware
app.use(express.json());

// Initialize Groq client
const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

app.post("/tts", async (req, res) => {
    try {
        const { text, voice = "Fritz-PlayAI" } = req.body;

        const groqRes = await fetch("https://api.groq.com/openai/v1/audio/speech", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model: "playai-tts",
                voice,
                input: text,
                response_format: "wav"
            }),
        });

        if (!groqRes.ok) {
            const errText = await groqRes.text();
            throw new Error(`Groq API error: ${groqRes.status} ${errText}`);
        }

        const buffer = Buffer.from(await groqRes.arrayBuffer());
        res.setHeader("Content-Type", "audio/wav");
        res.send(buffer);
    } catch (err) {
        console.error("Error:", err);
        res.status(500).json({ error: err.message });
    }
});

// add below your /tts route
app.post("/chat", async (req, res) => {
    try {
        const { messages } = req.body;
        if (!messages) return res.status(400).json({ error: "Missing messages" });

        const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                messages,
            }),
        });

        if (!groqRes.ok) {
            const errText = await groqRes.text();
            throw new Error(`Groq API error: ${groqRes.status} ${errText}`);
        }

        const data = await groqRes.json();
        res.json({ reply: data.choices[0]?.message?.content });
    } catch (err) {
        console.error("Chat Error:", err);
        res.status(500).json({ error: err.message });
    }
});


// Health check endpoint
app.get("/", (req, res) => {
    res.json({ status: "Server is running", endpoints: ["/tts"] });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
