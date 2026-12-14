
function inscrire(nomActivite) {
  document.getElementById("activite").value = nomActivite;
  document.getElementById("inscription")
    .scrollIntoView({ behavior: "smooth" });
}

document.getElementById("formInscription")
  .addEventListener("submit", function(e) {
    e.preventDefault();

    const donnees = new FormData(this);

    const parent = donnees.get("parent");
    const enfant = donnees.get("enfant");
    const activite = donnees.get("activite");

    document.getElementById("message").textContent =
      "Merci " + parent +
      " ! Votre demande pour " + enfant +
      " à l'activité " + activite +
      " a été préparée. La réservation reste à confirmer.";

    this.reset();
  });
