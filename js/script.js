// Controleer of de gebruiker op de Homepagina zit.
const currentPage = window.location.pathname;

// COOKIE MELDING
if (currentPage.endsWith("/index.html") || currentPage === "/") {
  // Zoek de cookie-melding in HTML.
  const cookiePopup = document.getElementById("cookie-popup");

  // Zoek de Accept-knop in HTML.
  const acceptButton = document.getElementById("accept-cookies");

  // Zoek de Reject-knop in HTML.
  const rejectButton = document.getElementById("reject-cookies");

  // Controleer of de gebruiker eerder een keuze heeft gemaakt.
  if (localStorage.getItem("cookies") !== null) {
    cookiePopup.style.display = "none";
  }

  // Luister wanneer de gebruiker op Accept klikt.
  acceptButton.addEventListener("click", function () {
    localStorage.setItem("cookies", "accepted");
    console.log("The user has accepted cookies.");
    cookiePopup.style.display = "none";
  });

  // Luister wanneer de gebruiker op Reject klikt.
  rejectButton.addEventListener("click", function () {
    localStorage.setItem("cookies", "rejected");
    console.log("The user has rejected cookies.");
    cookiePopup.style.display = "none";
  });
}

// LIGHT MODE

// Zoek de Light Mode-knop in HTML.
const lightModeButton = document.getElementById("light-mode-button");

// Controleer of Light Mode eerder is ingeschakeld.
if (localStorage.getItem("lightMode") === "enabled") {
    document.body.classList.add("light-mode");
}

// Controleer of de knop bestaat.
if (lightModeButton) {

    // Luister wanneer de gebruiker op de knop klikt.
    lightModeButton.addEventListener("click", function () {

        document.body.classList.toggle("light-mode");

        // Onthoud de gekozen modus.
        if (document.body.classList.contains("light-mode")) {
            localStorage.setItem("lightMode", "enabled");
        } else {
            localStorage.setItem("lightMode", "disabled");
        }

        console.log("Light mode is gewijzigd.");
    });
}



// HOVER OVER DE AFBEELDING
// Zoek de afbeelding in HTML.
const foto = document.querySelector(".foto");

// Controleer of de afbeelding bestaat.
if (foto) {
  // Luister wanneer de muis over de afbeelding gaat.
  foto.addEventListener("mouseover", function () {
    console.log("The user hovered over the image.");
  });
}

// WELKOMSTBERICHT
// Controleer of de gebruiker op de Homepagina zit.
if (currentPage.endsWith("/index.html") || currentPage === "/") {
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

// HAMBURGER MENU
// Zoek de hamburgerknop in HTML.
const menuButton = document.getElementById("menu-button");

// Zoek de navigatielinks in HTML.
const navLinks = document.querySelector(".nav-links");

// Controleer of de knop en navigatielinks bestaan.
if (menuButton && navLinks) {
  // Luister wanneer de gebruiker op de knop klikt.
  menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("active");
  });
}

// COUNTDOWN
// Zoek de countdown in HTML.
const timer = document.getElementById("timer");

// Controleer of de countdown bestaat.
if (timer) {
  // Stel de deadline in op 15 december 2026.
  const deadLine = new Date("December 15, 2026 23:59:59").getTime();

  // Werk de countdown elke seconde bij.
  const countdown = setInterval(function () {
    // Haal de huidige datum en tijd op.
    const nu = new Date().getTime();

    // Bereken hoeveel tijd er nog over is.
    const verschil = deadLine - nu;

    // Stop de countdown wanneer de deadline voorbij is.
    if (verschil < 0) {
      clearInterval(countdown);
      timer.innerHTML = "The deadline has passed!";
      return;
    }

    // Bereken de dagen, uren, minuten en seconden.
    const dagen = Math.floor(verschil / (1000 * 60 * 60 * 24));
    const uren = Math.floor(
      (verschil % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
    );
    const minuten = Math.floor((verschil % (1000 * 60 * 60)) / (1000 * 60));
    const seconden = Math.floor((verschil % (1000 * 60)) / 1000);

    // Toon de countdown op de website.
    timer.innerHTML =
      dagen + " D " + uren + " H " + minuten + " m " + seconden + " s";
  }, 1000);
}
