var taux = {
  longueur: { m: 1, km: 1000, cm: 0.01 },
  masse: { kg: 1, g: 0.001, t: 1000 },
  devises: { TND: 1, EUR: 3.35, USD: 3.10 }
};

var unitesTemp = ["C", "F", "K"];

var categorieEl = document.getElementById("categorie");
var valeurEl = document.getElementById("valeur");
var departEl = document.getElementById("unite-depart");
var arriveeEl = document.getElementById("unite-arrivee");
var btnInverser = document.getElementById("btn-inverser");
var erreurEl = document.getElementById("erreur-conv");
var resultatEl = document.getElementById("resultat-conv");

function remplirUnites() {
  var cat = categorieEl.value;
  var liste = (cat === "temperature") ? unitesTemp : Object.keys(taux[cat]);

  departEl.innerHTML = "";
  arriveeEl.innerHTML = "";

  for (var i = 0; i < liste.length; i++) {
    var opt1 = document.createElement("option");
    opt1.value = liste[i];
    opt1.textContent = liste[i];
    departEl.appendChild(opt1);

    var opt2 = document.createElement("option");
    opt2.value = liste[i];
    opt2.textContent = liste[i];
    arriveeEl.appendChild(opt2);
  }

  if (liste.length > 1) {
    arriveeEl.selectedIndex = 1;
  }
}

function convertirTemp(val, de, vers) {
  var celsius;
  if (de === "C") celsius = val;
  else if (de === "F") celsius = (val - 32) * 5 / 9;
  else celsius = val - 273.15;

  if (vers === "C") return celsius;
  if (vers === "F") return celsius * 9 / 5 + 32;
  return celsius + 273.15;
}

function calculer() {
  var texte = valeurEl.value.trim().replace(",", ".");
  var val = parseFloat(texte);

  if (texte === "" || isNaN(val) || !isFinite(val)) {
    erreurEl.textContent = "Entrez un nombre valide.";
    resultatEl.textContent = "";
    return;
  }

  erreurEl.textContent = "";
  var cat = categorieEl.value;
  var de = departEl.value;
  var vers = arriveeEl.value;
  var res;

  if (cat === "temperature") {
    res = convertirTemp(val, de, vers);
  } else {
    res = (val * taux[cat][de]) / taux[cat][vers];
  }

  var arrondi = Math.round(res * 1000) / 1000;
  resultatEl.textContent = val + " " + de + " = " + arrondi + " " + vers;
}

categorieEl.addEventListener("change", function () {
  remplirUnites();
  calculer();
});
valeurEl.addEventListener("input", calculer);
departEl.addEventListener("change", calculer);
arriveeEl.addEventListener("change", calculer);

btnInverser.addEventListener("click", function () {
  var temp = departEl.value;
  departEl.value = arriveeEl.value;
  arriveeEl.value = temp;
  calculer();
});

remplirUnites();
calculer();
