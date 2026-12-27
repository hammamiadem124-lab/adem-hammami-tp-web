var btnTheme = document.getElementById("btn-theme");
var formContact = document.getElementById("form-contact");
var msgContact = document.getElementById("msg-contact");

function basculerTheme() {
  document.body.classList.toggle("sombre");
}

function verifierContact(event) {
  event.preventDefault();
  var nom = document.getElementById("nom").value.trim();
  var email = document.getElementById("email").value.trim();
  var message = document.getElementById("message").value.trim();

  msgContact.className = "";

  if (nom === "" || email === "" || message === "") {
    msgContact.textContent = "Veuillez remplir tous les champs.";
    msgContact.className = "erreur";
    return;
  }

  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    msgContact.textContent = "Adresse email invalide.";
    msgContact.className = "erreur";
    return;
  }

  msgContact.textContent = "Message verifie pour " + nom + ".";
  msgContact.className = "ok";
  formContact.reset();
}

btnTheme.addEventListener("click", basculerTheme);
formContact.addEventListener("submit", verifierContact);
