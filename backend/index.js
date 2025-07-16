const express = require('express');
const path = require('path');
const app = express();

// Servir les fichiers Vue.js (dist)
app.use(express.static(path.join(__dirname, 'dist')));

// Pour toutes les routes, renvoyer index.html (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// Port
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});
