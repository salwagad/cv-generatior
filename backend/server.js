// 1. Importe les librairies
const express = require('express');
const cors = require('cors');

// 2. Crée l'application Express
const app = express();

// 3. Active CORS et JSON
app.use(cors());
app.use(express.json());

// 4. "Base de données" temporaire
let cvs = [];

// 5. Route pour sauvegarder un CV
app.post('/api/save-cv', (req, res) => {
    const cvData = req.body;
    cvs.push(cvData);
    res.json({ message: 'CV enregistré !', cv: cvData });
});

// 6. Démarre le serveur
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Serveur backend sur http://localhost:${PORT}`);
});