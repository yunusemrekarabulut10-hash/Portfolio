alert("deze website maakt gebruik van cookies door op ok te klikken ga je akkoord.")
console.log("Gebruiker accepteert cookies.")

function logo_alert(){
  alert("dit doet niks")
  console.log("Gebruiker probeert op de logo te klikken.")
}

function light_dark_mode (){
  var element = document.body;
  element.classList.toggle("dark-mode");
  console.log("Gebruiker heeft light/dark mode knop gedrukt.")
}

const uur = new Date().getHours();

if (uur >= 6 && uur < 12) {
  alert("Goedemorgen");
} else if (uur >= 12 && uur < 18) {
  alert("Goedemiddag");
} else if (uur >= 18 && uur < 23) {
  alert("Goedenavond");
} else {
  alert("Goedenacht");
}
console.log("gebruiker begroet")