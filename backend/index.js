const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'dist')));

// API Routes
let cvs = [];
app.post('/api/save-cv', (req, res) => {
    const cvData = req.body;
    cvs.push(cvData);
    res.json({ message: 'CV enregistré !', cv: cvData });
});

// Pour toutes les autres routes, renvoyer index.html (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// Port
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});