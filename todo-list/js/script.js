const liste = document.querySelector('#liste');
const champ = document.querySelector('#tache');
// Charge les tâches enregistrées (ou un tableau vide)
let taches = JSON.parse(localStorage.getItem('taches')) || [];

// Enregistre puis réaffiche toute la liste
function afficher() {
  localStorage.setItem('taches', JSON.stringify(taches));
  liste.textContent = '';
  taches.forEach((tache, index) => {
    const li = document.createElement('li');
    const caseFaite = document.createElement('input');
    caseFaite.type = 'checkbox';
    caseFaite.checked = tache.faite;
    caseFaite.setAttribute('aria-label', 'Terminée : ' + tache.texte);
    caseFaite.addEventListener('change', () => {
      tache.faite = caseFaite.checked;
      afficher();
    });
    const texte = document.createElement('span');
    texte.textContent = tache.texte;
    texte.classList.toggle('faite', tache.faite);
    const supprimer = document.createElement('button');
    supprimer.textContent = 'Supprimer';
    supprimer.addEventListener('click', () => {
      taches.splice(index, 1);
      afficher();
    });
    li.append(caseFaite, texte, supprimer);
    liste.append(li);
  });
  const restantes = taches.filter((tache) => !tache.faite).length;
  document.querySelector('#compteur').textContent = 'Tâches restantes : ' + restantes;
}

document.querySelector('#form').addEventListener('submit', (event) => {
  event.preventDefault();
  const texte = champ.value.trim();
  if (texte) {
    taches.push({ texte: texte, faite: false });
    champ.value = '';
    afficher();
  }
});
afficher();
