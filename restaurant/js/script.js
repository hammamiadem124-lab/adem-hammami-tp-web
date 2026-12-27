const burger = document.querySelector('#burger');
// Ouvre ou ferme le menu sur mobile
burger.addEventListener('click', () => {
  const ouvert = document.querySelector('#menu').classList.toggle('ouvert');
  burger.setAttribute('aria-expanded', ouvert);
});
document.querySelector('#form').addEventListener('submit', (event) => {
  event.preventDefault();
  const nom = document.querySelector('#nom').value.trim();
  const date = document.querySelector('#date').value;
  const nombre = Number(document.querySelector('#nombre').value);
  // Date du jour au format AAAA-MM-JJ, heure locale
  const aujourdhui = new Date().toLocaleDateString('en-CA');
  const valide = nom && date >= aujourdhui && Number.isInteger(nombre) && nombre >= 1 && nombre <= 20;
  document.querySelector('#retour').textContent = valide
    ? 'Demande valide (démonstration : rien n’est envoyé).'
    : 'Vérifiez le nom, la date (pas dans le passé) et le nombre.';
});
