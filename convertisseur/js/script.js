// Valeur de chaque unité par rapport à la première de sa catégorie
const unites = {
  longueur: { m: 1, km: 1000, cm: 0.01 },
  masse: { kg: 1, g: 0.001, tonne: 1000 },
  temperature: { '°C': null, '°F': null, K: null }
};
const [categorie, valeur, de, vers] = ['categorie', 'valeur', 'de', 'vers'].map((id) => document.getElementById(id));

function remplirUnites() {
  const noms = Object.keys(unites[categorie.value]);
  [de, vers].forEach((select) => {
    select.replaceChildren(...noms.map((nom) => new Option(nom)));
  });
  vers.selectedIndex = 1;
  convertir();
}

// La température passe d'abord par les degrés Celsius
function convertirTemperature(x) {
  let celsius = x;
  if (de.value === '°F') celsius = (x - 32) * 5 / 9;
  if (de.value === 'K') celsius = x - 273.15;
  if (vers.value === '°F') return celsius * 9 / 5 + 32;
  if (vers.value === 'K') return celsius + 273.15;
  return celsius;
}

function convertir() {
  const texte = valeur.value.trim().replace(',', '.');
  const x = Number(texte);
  const sortie = document.querySelector('#resultat');
  if (texte === '' || !Number.isFinite(x)) {
    sortie.textContent = 'Entrez un nombre.';
    return;
  }
  const table = unites[categorie.value];
  const y = categorie.value === 'temperature'
    ? convertirTemperature(x)
    : x * table[de.value] / table[vers.value];
  sortie.textContent = y.toLocaleString('fr-FR', { maximumFractionDigits: 6 }) + ' ' + vers.value;
}

categorie.addEventListener('change', remplirUnites);
[valeur, de, vers].forEach((element) => element.addEventListener('input', convertir));
document.querySelector('#inverser').addEventListener('click', () => {
  [de.value, vers.value] = [vers.value, de.value];
  convertir();
});
remplirUnites();
