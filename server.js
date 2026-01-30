require('dotenv').config(); // Loads variables from .env
const express = require('express');
const path = require('path');
const axios = require('axios');
const app = express();

const PORT = process.env.PORT || 3000;
const HASURA_URL = process.env.HASURA_URL;
const HASURA_ADMIN_SECRET = process.env.HASURA_ADMIN_SECRET;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Secure Proxy Route
app.post('/api/graphql', async (req, res) => {
    try {
        const response = await axios({
            url: HASURA_URL,
            method: 'POST',
            headers: {
                'x-hasura-admin-secret': HASURA_ADMIN_SECRET,
                'Content-Type': 'application/json'
            },
            data: req.body
        });
        res.json(response.data);
    } catch (error) {
        console.error('Proxy Error:', error.message);
        res.status(500).json({ error: 'Failed to communicate with Hasura' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});