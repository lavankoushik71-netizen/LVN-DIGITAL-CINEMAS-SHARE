
/*
  BASIC DEMO PASSWORD ONLY.

  This password is visible in public source code.
  It is NOT secure authentication.
*/

const CINEMA_PASSWORD = "LVN@123";

function unlockMovie() {

  const password = document
    .getElementById("passwordInput")
    .value;

  const error = document.getElementById("errorMessage");

  if (password === CINEMA_PASSWORD) {

    document.getElementById("loginScreen").hidden = true;

    document.getElementById("movieScreen").hidden = false;

    error.textContent = "";

  } else {

    error.textContent = "❌ Incorrect Password!";

  }
}

function logout() {

  const player = document.getElementById("moviePlayer");

  player.pause();

  document.getElementById("movieScreen").hidden = true;

  document.getElementById("loginScreen").hidden = false;

  document.getElementById("passwordInput").value = "";

  document.getElementById("errorMessage").textContent = "";

}
