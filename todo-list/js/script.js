var CLE_STOCKAGE = "tp_web_taches";
var taches = [];
var filtreActuel = "toutes";

var formTache = document.getElementById("form-tache");
var champTache = document.getElementById("champ-tache");
var erreurTache = document.getElementById("erreur-tache");
var listeTaches = document.getElementById("liste-taches");
var compteurEl = document.getElementById("compteur");

function chargerTaches() {
  var texte = localStorage.getItem(CLE_STOCKAGE);
  if (texte) {
    taches = JSON.parse(texte);
  }
}

function sauvegarderTaches() {
  localStorage.setItem(CLE_STOCKAGE, JSON.stringify(taches));
}

function afficherTaches() {
  listeTaches.innerHTML = "";
  var restantes = 0;

  for (var i = 0; i < taches.length; i++) {
    var t = taches[i];
    if (!t.faite) {
      restantes++;
    }

    if (filtreActuel === "actives" && t.faite) continue;
    if (filtreActuel === "faites" && !t.faite) continue;

    var li = document.createElement("li");

    var span = document.createElement("span");
    span.textContent = t.titre;
    span.className = t.faite ? "texte-tache terminee" : "texte-tache";

    var actions = document.createElement("div");
    actions.className = "actions-tache";

    var btnFait = document.createElement("button");
    btnFait.type = "button";
    btnFait.textContent = t.faite ? "Annuler" : "Fait";
    btnFait.dataset.index = i;
    btnFait.addEventListener("click", basculerTache);

    var btnModif = document.createElement("button");
    btnModif.type = "button";
    btnModif.textContent = "Modifier";
    btnModif.dataset.index = i;
    btnModif.addEventListener("click", modifierTache);

    var btnSuppr = document.createElement("button");
    btnSuppr.type = "button";
    btnSuppr.textContent = "Supprimer";
    btnSuppr.dataset.index = i;
    btnSuppr.addEventListener("click", supprimerTache);

    actions.appendChild(btnFait);
    actions.appendChild(btnModif);
    actions.appendChild(btnSuppr);

    li.appendChild(span);
    li.appendChild(actions);
    listeTaches.appendChild(li);
  }

  compteurEl.textContent = " - " + restantes + " restante(s)";
}

function ajouterTache(event) {
  event.preventDefault();
  var titre = champTache.value.trim();

  if (titre === "") {
    erreurTache.textContent = "Saisissez une tache non vide.";
    return;
  }

  erreurTache.textContent = "";
  taches.push({ titre: titre, faite: false });
  sauvegarderTaches();
  champTache.value = "";
  afficherTaches();
}

function basculerTache(event) {
  var idx = parseInt(event.target.dataset.index, 10);
  taches[idx].faite = !taches[idx].faite;
  sauvegarderTaches();
  afficherTaches();
}

function modifierTache(event) {
  var idx = parseInt(event.target.dataset.index, 10);
  var nouveau = prompt("Modifier la tache :", taches[idx].titre);
  if (nouveau !== null && nouveau.trim() !== "") {
    taches[idx].titre = nouveau.trim();
    sauvegarderTaches();
    afficherTaches();
  }
}

function supprimerTache(event) {
  var idx = parseInt(event.target.dataset.index, 10);
  taches.splice(idx, 1);
  sauvegarderTaches();
  afficherTaches();
}

formTache.addEventListener("submit", ajouterTache);
document.getElementById("filtre-toutes").addEventListener("click", function () {
  filtreActuel = "toutes";
  afficherTaches();
});
document.getElementById("filtre-actives").addEventListener("click", function () {
  filtreActuel = "actives";
  afficherTaches();
});
document.getElementById("filtre-faites").addEventListener("click", function () {
  filtreActuel = "faites";
  afficherTaches();
});

chargerTaches();
afficherTaches();
