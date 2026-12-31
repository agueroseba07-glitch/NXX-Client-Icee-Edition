const navButtons = document.querySelectorAll(".nav");
const pages = document.querySelectorAll(".page");

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    navButtons.forEach((item) => item.classList.remove("active"));
    pages.forEach((page) => page.classList.remove("active-page"));
    button.classList.add("active");
    document.getElementById(button.dataset.page).classList.add("active-page");
  });
});

document.getElementById("play").addEventListener("click", () => {
  document.getElementById("play-hint").textContent =
    "Todavía no está conectado al lanzador oficial de Minecraft Bedrock. Esta acción no inicia el juego.";
});

if (window.nxx) {
  document.getElementById("version").textContent = window.nxx.version;
  document.getElementById("platform").textContent = window.nxx.platform;
}
