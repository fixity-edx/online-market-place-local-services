const express = require('express');
const router = express.Router();
console.log('AI Route Loaded');

router.get('/test', (req, res) => res.send('AI active'));

// Middleware for authentication (optional, can strict it to logged in users)
// Middleware for authentication (optional, can strict it to logged in users)
// We'll inline it for now as per other files or reuse if they exported it.
// Looking at other files, they defined auth inline. I'll define it inline or just make it public for now to test, 
// but better to be secure. I'll copy the auth middleware from other routes.

const authMiddleware = (req, res, next) => {
    const token = req.header('x-auth-token');
    // Allow if no token? No, let's require it for AI to prevent abuse.
    if (!token) return res.status(401).json({ msg: 'No token, authorization denied' });

    try {
        const jwt = require('jsonwebtoken');
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded.user;
        next();
    } catch (err) {
        res.status(401).json({ msg: 'Token is not valid' });
    }
};

router.post('/chat', authMiddleware, async (req, res) => {
    const { message } = req.body;

    if (!message) {
        return res.status(400).json({ msg: 'Message is required' });
    }

    try {
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.GROK_API_KEY}`
            },
            body: JSON.stringify({
                messages: [
                    { role: "system", content: "You are a helpful AI assistant for a Local Services Marketplace." },
                    { role: "user", content: message }
                ],
                model: "llama-3.1-8b-instant", // using Groq model
                stream: false,
                temperature: 0.7
            })
        });

        const data = await response.json();

        if (!response.ok) {
            console.error('Grok API Error:', data);
            return res.status(response.status).json({ msg: 'Error from AI provider', error: data });
        }

        res.json({ reply: data.choices[0].message.content });

    } catch (err) {
        console.error('AI Route Error:', err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
