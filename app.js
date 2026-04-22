const express = require('express');
const path = require('path');
const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// EJS aur Views Setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'ui'));

// 1. Chatbot Page Route
app.get('/chatbot', (req, res) => {
    res.render('chatbot'); 
});

// 2. Chat Logic in English
app.post('/chat', (req, res) => {
    const userMsg = req.body.message ? req.body.message.toLowerCase() : "";
    let botReply = "I am sorry, I didn't understand that. Would you like to ask about DSA, Web Dev, or Cloud Computing?";

    if (userMsg.includes("dsa") || userMsg.includes("data structure") || userMsg.includes("algorithm")) {
        botReply = "<b>DSA:</b> It is the foundation of Computer Science. It teaches efficient data storage and fast problem-solving.";
    } 
    else if (userMsg.includes("web dev") || userMsg.includes("html") || userMsg.includes("development")) {
        botReply = "<b>Web Development:</b> It involves building websites using HTML, CSS, and JavaScript.";
    } 
    else if (userMsg.includes("cloud") || userMsg.includes("aws") || userMsg.includes("azure")) {
        botReply = "<b>Cloud Computing:</b> It is the practice of using remote servers on the internet to process data.";
    }
    else if (userMsg.includes("hi") || userMsg.includes("hello") || userMsg.includes("hey")) {
        botReply = "Hello! I am your AI Teacher. You can ask me about DSA, Web Dev, or Cloud Computing.";
    }

    res.json({ reply: botReply });
});

// Server Start
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server started at http://localhost:${PORT}/chatbot`);
});