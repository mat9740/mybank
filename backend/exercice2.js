const express = require("express");

const app = express();
const PORT = 3001;

// Autoriser le serveur à recevoir du JSON
app.use(express.json());

// Notre base de données temporaire
let clients = [
  { id: 1, nom: "Alice", email: "alice@gmail.com" },
  { id: 2, nom: "Thomas", email: "thomas@gmail.com" },
];

// ROUTE GET : récupérer tous les clients
app.get("/clients", (req, res) => {
  res.json(clients);
});

// ROUTE POST : ajouter un client

app.post("/clients", (req, res) => {
  console.log(req.body);

  res.json({
    message: "Client reçu avec succès",
  });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log("Serveur démarré sur le port " + PORT);
});
