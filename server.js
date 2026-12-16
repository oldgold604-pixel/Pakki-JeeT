const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Aapki saari files (html, css, js) isi folder mein honi chahiye
app.use(express.static(path.join(__dirname, './')));

app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
