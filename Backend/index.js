require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
const port = 4000;
app.get('/', (req, res) =>{
    res.send("Hello World");
});
app.get('/api/message', (req, res) =>{
    res.json({
        message: "Hello from backend!"
    });
});
module.exports = app;