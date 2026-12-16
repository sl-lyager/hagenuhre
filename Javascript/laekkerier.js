const burger = document.getElementById("burger");
const header = document.querySelector("header");

burger.addEventListener("click", () => {
  const isOpen = header.classList.toggle("menu-open");

  burger.textContent = isOpen ? "X" : "☰";
  burger.setAttribute("aria-expanded", isOpen);
  burger.setAttribute("aria-label", isOpen ? "Luk menu" : "Åben menu");
});
