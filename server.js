const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 10000;

// Static files (css, js) root mein hain, isliye ye zaroori hai
app.use(express.static(__dirname));

app.get('*', (req, res) => {
    // Hum server ko bata rahe hain ki index.html 'TaazaKhaBar' folder ke andar hai
    res.sendFile(path.join(__dirname, 'TaazaKhaBar', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
