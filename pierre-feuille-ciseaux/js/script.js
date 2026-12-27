var coups = ["pierre", "feuille", "ciseaux"];
var scoreJoueur = 0;
var scoreOrdi = 0;
var manche = 0;
var limite = 5;

var scoreJoueurEl = document.getElementById("score-joueur");
var scoreOrdiEl = document.getElementById("score-ordi");
var resultatEl = document.getElementById("resultat-manche");
var historiqueEl = document.getElementById("historique");

var btnPierre = document.getElementById("btn-pierre");
var btnFeuille = document.getElementById("btn-feuille");
var btnCiseaux = document.getElementById("btn-ciseaux");
var btnReset = document.getElementById("btn-reset");

function jouer(choixJoueur) {
  if (scoreJoueur >= limite || scoreOrdi >= limite) {
    return;
  }

  var indexOrdi = Math.floor(Math.random() * coups.length);
  var choixOrdi = coups[indexOrdi];
  manche++;

  var texteResultat;
  if (choixJoueur === choixOrdi) {
    texteResultat = "Egalite";
  } else if (
    (choixJoueur === "pierre" && choixOrdi === "ciseaux") ||
    (choixJoueur === "feuille" && choixOrdi === "pierre") ||
    (choixJoueur === "ciseaux" && choixOrdi === "feuille")
  ) {
    scoreJoueur++;
    texteResultat = "Gagne";
  } else {
    scoreOrdi++;
    texteResultat = "Perdu";
  }

  scoreJoueurEl.textContent = scoreJoueur;
  scoreOrdiEl.textContent = scoreOrdi;

  var li = document.createElement("li");
  li.textContent = "Manche " + manche + " : " + choixJoueur + " contre " + choixOrdi + " -> " + texteResultat;
  historiqueEl.insertBefore(li, historiqueEl.firstChild);

  if (scoreJoueur >= limite) {
    resultatEl.textContent = "Victoire du joueur !";
  } else if (scoreOrdi >= limite) {
    resultatEl.textContent = "Victoire de l'ordinateur.";
  } else {
    resultatEl.textContent = texteResultat + " (" + choixJoueur + " / " + choixOrdi + ")";
  }
}

function reinitialiser() {
  scoreJoueur = 0;
  scoreOrdi = 0;
  manche = 0;
  scoreJoueurEl.textContent = "0";
  scoreOrdiEl.textContent = "0";
  resultatEl.textContent = "Faites votre choix.";
  historiqueEl.innerHTML = "";
}

btnPierre.addEventListener("click", function () { jouer("pierre"); });
btnFeuille.addEventListener("click", function () { jouer("feuille"); });
btnCiseaux.addEventListener("click", function () { jouer("ciseaux"); });
btnReset.addEventListener("click", reinitialiser);
