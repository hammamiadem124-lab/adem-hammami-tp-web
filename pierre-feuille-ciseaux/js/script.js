const choix = ['pierre', 'feuille', 'ciseaux'];
// Chaque choix bat celui qui lui est associé
const bat = { pierre: 'ciseaux', feuille: 'pierre', ciseaux: 'feuille' };
const scores = { joueur: 0, ordi: 0 };
const resultat = document.querySelector('#resultat');

function afficherScores() {
  document.querySelector('#joueur').textContent = scores.joueur;
  document.querySelector('#ordi').textContent = scores.ordi;
}

function jouer(joueur) {
  const ordi = choix[Math.floor(Math.random() * choix.length)];
  let message = 'Égalité';
  if (bat[joueur] === ordi) {
    scores.joueur++;
    message = 'Gagné';
  } else if (joueur !== ordi) {
    scores.ordi++;
    message = 'Perdu';
  }
  resultat.textContent = message + ' : l’ordinateur a choisi ' + ordi + '.';
  afficherScores();
}

document.querySelectorAll('[data-choix]').forEach((bouton) => {
  bouton.addEventListener('click', () => jouer(bouton.dataset.choix));
});
document.querySelector('#reset').addEventListener('click', () => {
  scores.joueur = 0;
  scores.ordi = 0;
  resultat.textContent = 'Faites votre choix.';
  afficherScores();
});
