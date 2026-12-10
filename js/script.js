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
    }
    else if (uur >= 12 && uur < 18) {
        alert("Good afternoon!(*^_^*)");
    }
    else if (uur >= 18 && uur < 22) {
        alert("Good evening!(*^_^*)");
    }
    else {
        alert("Good night!(*^_^*)");
    }
}
