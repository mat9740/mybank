const solde = 500;

function afficherSolde() {
  console.log("Votre solde est de " + solde + " euros");
}

function deposer(montant) {
  if (montant <= 0) {
    console.log("Montant invalide");
  } else {
    solde += montant;
  }
}

function retirer(montant) {
  if (montant <= 0) {
    console.log("Montant invalide");
  } else if (montant >= solde) {
    console.log("Solde insiffisant");
  } else {
    solde -= montant;
    console.log("votre solde est de " + solde + " euros");
  }
}

afficherSolde();

deposer(200);

retirer(100);

retirer(1000);

deposer(-50);
