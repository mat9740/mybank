const express = require("express");

const app = express();

app.use(express.json());

app.post("/users", (req, res) => {
  const user = req.body;

  res.json({
    message: "Utilisateur reçu",
    user: user,
  });
});

app.get("/users", (req, res) => {
  res.json({
    message: "Liste des utilisateurs",
    users: ["Mathieu", "Thomas", "Julie"],
  });
});

//premiere route
app.get("/", (req, res) => {
  res.send("Bienvenue sur MyBank !");
});

// demarrage du serveur
app.listen(3000, () => {
  console.log("MyBank démarre sur le port 3000");
});
