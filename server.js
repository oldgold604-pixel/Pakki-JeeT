const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 10000; // Render uses 10000

// Ye line check karegi ki files kahan hain
app.use(express.static(__dirname));

app.get('*', (req, res) => {
    // Ye line index.html ko dhoond kar load karegi
    res.sendFile(path.join(__dirname, 'index.html'), (err) => {
        if (err) {
            res.status(404).send("Bhai, index.html file nahi mili! Check karo ki file GitHub ke main folder mein hai ya nahi.");
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
