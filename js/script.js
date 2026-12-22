
const formulaire = document.getElementById("formContact");

if (formulaire) {
  formulaire.addEventListener("submit", validerFormulaire);


  document.getElementById("nom").addEventListener("blur", verifierNom);
  document.getElementById("prenom").addEventListener("blur", verifierNom);
  document.getElementById("email").addEventListener("blur", verifierEmail);
  document.getElementById("telephone").addEventListener("blur", verifierTelephone);
  document.getElementById("date").addEventListener("change", verifierDate);
  document.getElementById("message").addEventListener("input", verifierMessage);
}


function appliquerStyle(champ, estValide) {
  if (!champ) return;
  if (estValide) {
    champ.style.borderColor = "#2ecc71"; // Vert
  } else {
    champ.style.borderColor = "#e74c3c"; // Rouge
  }
}


function verifierNom() {
  const champNom = document.getElementById("nom");
  const champPrenom = document.getElementById("prenom");
  const erreurNom = document.getElementById("erreurNom");
  const erreurPrenom = document.getElementById("erreurPrenom");

 
  const regexLettres = /^[A-Za-zÀ-ÿ\s-]+$/;
  let valide = true;

  const nom = champNom.value.trim();
  if (nom.length < 3 || !regexLettres.test(nom)) {
    erreurNom.textContent = "Nom invalide (3 lettres minimum, lettres uniquement).";
    appliquerStyle(champNom, false);
    valide = false;
  } else {
    erreurNom.textContent = "";
    appliquerStyle(champNom, true);
  }

  const prenom = champPrenom.value.trim();
  if (prenom.length < 3 || !regexLettres.test(prenom)) {
    erreurPrenom.textContent = "Prénom invalide (3 lettres minimum, lettres uniquement).";
    appliquerStyle(champPrenom, false);
    valide = false;
  } else {
    erreurPrenom.textContent = "";
    appliquerStyle(champPrenom, true);
  }

  return valide;
}


function verifierEmail() {
  const champEmail = document.getElementById("email");
  const erreur = document.getElementById("erreurEmail");
  const email = champEmail.value.trim();

  const positionArobase = email.indexOf("@");
  const positionPoint = email.lastIndexOf(".");

  if (
    email === "" ||
    positionArobase < 1 ||
    positionPoint < positionArobase + 2 ||
    positionPoint === email.length - 1
  ) {
    erreur.textContent = "Adresse e-mail invalide (ex : exemple@site.com).";
    appliquerStyle(champEmail, false);
    return false;
  }

  erreur.textContent = "";
  appliquerStyle(champEmail, true);
  return true;
}


function verifierTelephone() {
  const champTel = document.getElementById("telephone");
  const erreur = document.getElementById("erreurTelephone");
  const tel = champTel.value.trim();
  const regexTel = /^[0-9]{8}$/;

  if (!regexTel.test(tel)) {
    erreur.textContent = "Le téléphone doit contenir exactement 8 chiffres.";
    appliquerStyle(champTel, false);
    return false;
  }

  erreur.textContent = "";
  appliquerStyle(champTel, true);
  return true;
}


function verifierDate() {
  const champDate = document.getElementById("date");
  const erreur = document.getElementById("erreurDate");
  const dateValeur = champDate.value;

  if (dateValeur === "") {
    erreur.textContent = "Veuillez choisir votre date de naissance.";
    appliquerStyle(champDate, false);
    return false;
  }

  const dateSaisie = new Date(dateValeur);
  const aujourdhui = new Date();
  aujourdhui.setHours(0, 0, 0, 0);
  if (dateSaisie > aujourdhui) {
    erreur.textContent = "La date ne peut pas être dans le futur.";
    appliquerStyle(champDate, false);
    return false;
  }

  erreur.textContent = "";
  appliquerStyle(champDate, true);
  return true;
}


function verifierGenre() {
  const choix = document.getElementsByName("genre");
  const erreur = document.getElementById("erreurGenre");

  for (let i = 0; i < choix.length; i++) {
    if (choix[i].checked) {
      erreur.textContent = "";
      return true;
    }
  }

  erreur.textContent = "Veuillez sélectionner un genre.";
  return false;
}


function verifierInterets() {
  const cases = document.getElementsByName("interets");
  const erreur = document.getElementById("erreurInterets");

  for (let i = 0; i < cases.length; i++) {
    if (cases[i].checked) {
      erreur.textContent = "";
      return true;
    }
  }

  erreur.textContent = "Veuillez cocher au moins un centre d'intérêt.";
  return false;
}


function verifierMessage() {
  const champMessage = document.getElementById("message");
  const erreur = document.getElementById("erreurMessage");
  const texte = champMessage.value.trim();

  if (texte.length < 10 || texte.length > 300) {
    erreur.textContent = "Le message doit contenir entre 10 et 300 caractères.";
    appliquerStyle(champMessage, false);
    return false;
  }

  erreur.textContent = "";
  appliquerStyle(champMessage, true);
  return true;
}

function validerFormulaire(event) {
  event.preventDefault();

  const ok =
    verifierNom() &
    verifierEmail() &
    verifierTelephone() &
    verifierDate() &
    verifierGenre() &
    verifierInterets() &
    verifierMessage();

  if (ok) {
    afficherDansTableau();
    viderFormulaire();
  }
}


function afficherDansTableau() {
  const corpsTableau = document.getElementById("tableResultats");
  const ligne = corpsTableau.insertRow(-1);

  const nom = document.getElementById("nom").value.trim();
  const prenom = document.getElementById("prenom").value.trim();
  const email = document.getElementById("email").value.trim();
  const tel = document.getElementById("telephone").value.trim();
  const date = document.getElementById("date").value;
  const message = document.getElementById("message").value.trim();

 
  let genre = "";
  const radios = document.getElementsByName("genre");
  for (let i = 0; i < radios.length; i++) {
    if (radios[i].checked) {
      genre = radios[i].value;
      break;
    }
  }

  const interetsChoisis = [];
  const checkboxes = document.getElementsByName("interets");
  for (let i = 0; i < checkboxes.length; i++) {
    if (checkboxes[i].checked) {
      interetsChoisis.push(checkboxes[i].value);
    }
  }

  
  ligne.insertCell(0).textContent = nom + " " + prenom;
  ligne.insertCell(1).textContent = email;
  ligne.insertCell(2).textContent = tel;
  ligne.insertCell(3).textContent = date;
  ligne.insertCell(4).textContent = genre;
  ligne.insertCell(5).textContent = interetsChoisis.join(", ");
  ligne.insertCell(6).textContent = message;


  const celluleAction = ligne.insertCell(7);
  const btnSupprimer = document.createElement("button");
  btnSupprimer.type = "button";
  btnSupprimer.textContent = "Supprimer";
  btnSupprimer.className = "btn-supprimer";
  btnSupprimer.addEventListener("click", supprimerLigne);
  celluleAction.appendChild(btnSupprimer);
}


function viderFormulaire() {
  formulaire.reset();


  const ids = ["nom", "prenom", "email", "telephone", "date", "message"];
  for (let i = 0; i < ids.length; i++) {
    const champ = document.getElementById(ids[i]);
    if (champ) {
      champ.style.borderColor = "";
    }
  }
}


function supprimerLigne(event) {
  const bouton = event.target;
  const ligne = bouton.closest("tr");
  if (ligne) {
    ligne.remove();
  }
}
