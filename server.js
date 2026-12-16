const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 10000;

// Sabhi static files (css, js, images) ke liye
app.use(express.static(__dirname));

app.get('*', (req, res) => {
    const indexPath = path.join(__dirname, 'index.html');
    
    // Check if index.html exists
    if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
    } else {
        // Agar nahi mili, toh ye list dikhayega screen par
        const filesInRoot = fs.readdirSync(__dirname);
        res.status(404).send(`
            <h1>Debugging: File Not Found</h1>
            <p><strong>Current Directory:</strong> ${__dirname}</p>
            <p><strong>Files found here:</strong></p>
            <ul>${filesInRoot.map(f => `<li>${f}</li>`).join('')}</ul>
            <hr>
            <p>Bhai, agar is list mein index.html nahi hai, toh iska screenshot mujhe bhejo.</p>
        `);
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
