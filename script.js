// Recherche sur la page d'accueil : filtre les cartes d'outils.
function filtrerOutils(q) {
  q = (q || "").toLowerCase().trim();
  var cartes = document.querySelectorAll("#liste-outils .card");
  var visibles = 0;
  cartes.forEach(function (c) {
    var texte = c.textContent.toLowerCase();
    var ok = !q || texte.indexOf(q) !== -1;
    c.style.display = ok ? "" : "none";
    if (ok) visibles++;
  });
  var vide = document.getElementById("aucun-resultat");
  if (vide) vide.style.display = visibles === 0 ? "block" : "none";
}
document.addEventListener("DOMContentLoaded", function () {
  var champ = document.getElementById("recherche");
  if (champ) {
    champ.addEventListener("input", function () { filtrerOutils(champ.value); });
  }
});
