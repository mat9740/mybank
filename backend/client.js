(fetch("http://localhost:3001/clients"),
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      nom: "Mathieu",
      email: "mathieu@gmail.com",
    }),
  }

    .then((response) => response.json())
    .then((data) => {
      console.log(data);
    })
    .catch((error) => {
      console.log("Erreur :", error);
    }));
