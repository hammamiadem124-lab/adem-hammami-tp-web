var btnMenu = document.getElementById("btn-menu");
var menuNav = document.getElementById("menu-nav");
var formResa = document.getElementById("form-resa");
var msgResa = document.getElementById("msg-resa");

function toggleMenu() {
  menuNav.classList.toggle("ouvert");
}

function verifierReservation(event) {
  event.preventDefault();
  var nom = document.getElementById("resa-nom").value.trim();
  var date = document.getElementById("resa-date").value;
  var nb = parseInt(document.getElementById("resa-nb").value, 10);

  msgResa.className = "";

  if (nom === "" || date === "" || isNaN(nb) || nb < 1) {
    msgResa.textContent = "Verifiez le nom, la date et le nombre de personnes.";
    msgResa.className = "erreur";
    return;
  }

  msgResa.textContent = "Table reservee pour " + nom + " le " + date + " (" + nb + " pers.).";
  msgResa.className = "ok";
  formResa.reset();
}

btnMenu.addEventListener("click", toggleMenu);
formResa.addEventListener("submit", verifierReservation);
