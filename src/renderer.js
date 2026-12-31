const navButtons = document.querySelectorAll(".nav");
const pages = document.querySelectorAll(".page");
navButtons.forEach((button) => button.addEventListener("click", () => {
  navButtons.forEach((item) => item.classList.remove("active"));
  pages.forEach((page) => page.classList.remove("active-page"));
  button.classList.add("active");
  document.getElementById(button.dataset.page).classList.add("active-page");
}));
const playHint = document.getElementById("play-hint");
document.getElementById("play").addEventListener("click", async () => {
  playHint.textContent = "Solicitando apertura de Minecraft...";
  const result = await window.nxx.launch();
  playHint.textContent = result.message;
});
document.getElementById("install-hud").addEventListener("click", async () => {
  const status = document.getElementById("install-status");
  status.textContent = "Instalando NXX Ice HUD...";
  const result = await window.nxx.installHud();
  status.textContent = result.message;
  status.dataset.state = result.ok ? "success" : "error";
});
if (window.nxx) {
  document.getElementById("version").textContent = window.nxx.version;
  document.getElementById("platform").textContent = window.nxx.platform;
}
