/*-------------------------------------------------------------cookies-----------------------------------------------------------------*/
function setCookie(cname, cvalue, exdays) {
  const d = new Date();
  d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
  let expires = "expires="+d.toUTCString();
  document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
}

function getCookie(cname) {
  let name = cname + "=";
  let decodedCookie = decodeURIComponent(document.cookie);
  let ca = decodedCookie.split(';');
  for(let i = 0; i < ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) == ' ') {
      c = c.substring(1);
    }
    if (c.indexOf(name) == 0) {
      return c.substring(name.length, c.length);
    }
  }
  return "";
}

function checkCookie() {
  let user = getCookie("cookies");
  if (user != "") {
  } else {
    user = prompt("accepteer u cookies?", "");
    if (user != "" && user != null) {
      setCookie("cookies", user, 365);
    }
  }
}

/*-----------------------------------------------------------cookies_end---------------------------------------------------------------*/
/*------------------------------------------------------------logo_alert---------------------------------------------------------------*/
function logo_alert() {
  alert("dit doet niks")
  console.log("Gebruiker probeert op de logo te klikken.")
}

/*----------------------------------------------------------logo_alert_end-------------------------------------------------------------*/
/*------------------------------------------------------------countdown----------------------------------------------------------------*/
const countdownTarget = new Date(2026, 11, 14, 0, 0, 0).getTime();
const timerElement = document.getElementById("timer");

function updateCountdown() {
  const distance = countdownTarget - Date.now();

  if (distance <= 0) {
    timerElement.textContent = "Afgelopen";
    clearInterval(countdownInterval);
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  timerElement.textContent =
    `${days}d ${String(hours).padStart(2, "0")}u ` +
    `${String(minutes).padStart(2, "0")}m ${String(seconds).padStart(2, "0")}s`;
}

const countdownInterval = setInterval(updateCountdown, 1000);
updateCountdown();

/*---------------------------------------------------------countdown_end----------------------------------------------------------------*/
/*-----------------------------------------------------------dark_mode------------------------------------------------------------------*/
function light_dark_mode () {
  var element = document.body;
  element.classList.toggle("dark-mode");
  localStorage.setItem("darkMode", element.classList.contains("dark-mode"));
  console.log("Gebruiker heeft light/dark mode knop gedrukt.")
}

if (localStorage.getItem("darkMode") === "true") {
  document.body.classList.add("dark-mode");
}

/*---------------------------------------------------------dark_mode_end----------------------------------------------------------------*/
/*----------------------------------------------------------gedach_alert----------------------------------------------------------------*/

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

/*--------------------------------------------------------gedach_alert_end--------------------------------------------------------------*/
/*----------------------------------------------------------burger_menu-----------------------------------------------------------------*/
function burger_menu() {
  var burger = document.getElementById("buttons")

  if (burger.style.display === "none") {
    burger.style.display = "flex";
  } else {
    burger.style.display = "none"; 
  }
} 

/*--------------------------------------------------------burger_menu_end---------------------------------------------------------------*/