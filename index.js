const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Node.js App is running on Azure!');
});

app.get('/api', (req, res) => {
    res.json({
        message: "Hello from API",
        status: "success"
    });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});