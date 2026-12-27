// Mode sombre : ajoute ou retire la classe "sombre"
document.querySelector('#theme').addEventListener('click', () => {
  document.body.classList.toggle('sombre');
});
// Retour en haut de la page
document.querySelector('#haut').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
// Validation du formulaire
document.querySelector('#form').addEventListener('submit', (event) => {
  event.preventDefault();
  const nom = document.querySelector('#nom').value.trim();
  const email = document.querySelector('#email');
  const message = document.querySelector('#message').value.trim();
  const valide = nom && message && email.value && email.checkValidity();
  document.querySelector('#retour').textContent = valide
    ? 'Formulaire valide (démonstration : rien n’est envoyé).'
    : 'Remplissez tous les champs avec un e-mail correct.';
});
