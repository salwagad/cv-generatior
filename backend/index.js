const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'dist')));

// Health check route (ESSENTIEL pour Render)
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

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

// Port (avec 0.0.0.0 pour Render)
const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});