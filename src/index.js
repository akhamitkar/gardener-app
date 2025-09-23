const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, '..', 'public')));

// API endpoint to get gardeners
app.get('/api/gardeners', (req, res) => {
    fs.readFile(path.join(__dirname, '..', 'db.json'), 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            res.status(500).send('Error reading gardener data');
            return;
        }
        try {
            const jsonData = JSON.parse(data);
            res.json(jsonData.gardeners);
        } catch (parseErr) {
            console.error(parseErr);
            res.status(500).send('Error parsing gardener data');
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
