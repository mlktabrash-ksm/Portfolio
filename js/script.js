// Zoek de cookie-melding in HTML.
const cookiePopup = document.getElementById("cookie-popup");

// Zoek de Accept-knop in HTML.
const acceptButton = document.getElementById("accept-cookies");

// Zoek de Reject-knop in HTML.
const rejectButton = document.getElementById("reject-cookies");

// Luister wanneer de gebruiker op Accept klikt.
acceptButton.addEventListener("click", function () {
    console.log("The user has accepted cookies.");
    cookiePopup.style.display = "none";
});

// Luister wanneer de gebruiker op Reject klikt.
rejectButton.addEventListener("click", function () {
    console.log("The user has rejected cookies.");
    cookiePopup.style.display = "none";
});


// Zoek de Light Mode-knop in HTML.
const lightModeButton = document.getElementById("light-mode-button");

// Luister wanneer de gebruiker op de knop klikt.
lightModeButton.addEventListener("click", function () {
  // Voeg light-mode toe of verwijder deze van de body.
  document.body.classList.toggle("light-mode");
  console.log("Light mode is gewijzigd.");
});

// Zoek de afbeelding in HTML.
const foto = document.querySelector(".foto");

// Controleer of de afbeelding bestaat.
if (foto) {
  // Luister wanneer de muis over de afbeelding gaat.
  foto.addEventListener("mouseover", function () {
    console.log("The user hovered over the image.");
  });
}

// Controleer of de gebruiker op de Homepagina zit.
if (
  window.location.pathname.endsWith("/index.html") ||
  window.location.pathname === "/"
) {
  // Haal het huidige uur op.
  const uur = new Date().getHours();

  // Controleer welk welkomstbericht getoond moet worden.
  if (uur >= 6 && uur < 12) {
    alert("Good morning!(*^_^*)");
  } else if (uur >= 12 && uur < 18) {
    alert("Good afternoon!(*^_^*)");
  } else if (uur >= 18 && uur < 22) {
    alert("Good evening!(*^_^*)");
  } else {
    alert("Good night!(*^_^*)");
  }
}

// Zoek de hamburgerknop in HTML.
const menuButton = document.getElementById("menu-button");
// Zoek de navigatielinks in HTML.
const navLinks = document.querySelector(".nav-links");
// Luister wanneer de gebruiker op de knop klikt.
menuButton.addEventListener("click", function () {
  navLinks.classList.toggle("active");
});

// Stel de deadline in op 14 december 2026.
const deadLine = new Date("December 14, 2026 23:59:59").getTime();

// Zoek de countdown in HTML.
const timer = document.getElementById("timer");

// Werk de countdown elke seconde bij.
const countdown = setInterval(function () {

    // Haal de huidige datum en tijd op.
    const nu = new Date().getTime();

    // Bereken hoeveel tijd er nog over is.
    const verschil = deadLine - nu;

    // Bereken de dagen, uren, minuten en seconden.
    const dagen = Math.floor(verschil / (1000 * 60 * 60 * 24));
    const uren = Math.floor((verschil % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minuten = Math.floor((verschil % (1000 * 60 * 60)) / (1000 * 60));
    const seconden = Math.floor((verschil % (1000 * 60)) / 1000);

    // Toon de countdown op de website.
    timer.innerHTML = dagen + " D " + uren + " H " +
        minuten + " m " + seconden + " s";

    // Stop de countdown wanneer de deadline voorbij is.
    if (verschil < 0) {
        clearInterval(countdown);
        timer.innerHTML = "The deadline has passed!";
    }

}, 1000);
