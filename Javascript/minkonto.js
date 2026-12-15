const loginForm = document.querySelector("#login_form");
const registerForm = document.querySelector("#register_form");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  alert("Dette er en prototype. Du er ikke logget ind.");
});

registerForm.addEventListener("submit", function (event) {
  event.preventDefault();

  alert("Dette er en prototype. Der er ikke oprettet en konto.");
});
