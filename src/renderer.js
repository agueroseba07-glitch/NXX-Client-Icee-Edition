const navButtons = document.querySelectorAll(".nav");
const pages = document.querySelectorAll(".page");
navButtons.forEach((button) => button.addEventListener("click", () => {
  navButtons.forEach((item) => item.classList.remove("active"));
  pages.forEach((page) => page.classList.remove("active-page"));
  button.classList.add("active");
  document.getElementById(button.dataset.page).classList.add("active-page");
}));

const status = document.getElementById("game-status");
const playHint = document.getElementById("play-hint");
const moduleInputs = [...document.querySelectorAll("[data-module]")];
const profileButtons = [...document.querySelectorAll("[data-profile]")];
let settings = { profile: "Ice", modules: { coordinates: true, direction: true, speedometer: false, clock: false, timer: false } };

function renderSettings() {
  moduleInputs.forEach(input => { input.checked = Boolean(settings.modules[input.dataset.module]); });
  profileButtons.forEach(button => button.classList.toggle("selected", button.dataset.profile === settings.profile));
}
async function persist() {
  const result = await window.nxx.saveSettings(settings);
  const note = document.getElementById("settings-status");
  if (note) note.textContent = result.ok ? "Configuración guardada en este equipo." : "No se pudo guardar la configuración.";
}
(async () => {
  if (!window.nxx) return;
  document.getElementById("version").textContent = window.nxx.version;
  document.getElementById("platform").textContent = window.nxx.platform;
  const saved = await window.nxx.loadSettings();
  settings = { ...settings, ...saved, modules: { ...settings.modules, ...(saved.modules || {}) } };
  renderSettings();
  const result = await window.nxx.detect();
  status.textContent = result.message;
  status.dataset.state = result.found ? "success" : "warning";
})();
moduleInputs.forEach(input => input.addEventListener("change", async () => {
  settings.modules[input.dataset.module] = input.checked;
  await persist();
}));
profileButtons.forEach(button => button.addEventListener("click", async () => {
  settings.profile = button.dataset.profile;
  const presets = {
    Ice: { coordinates: true, direction: true, speedometer: false, clock: false, timer: false },
    PvP: { coordinates: true, direction: true, speedometer: true, clock: false, timer: true },
    Survival: { coordinates: true, direction: true, speedometer: false, clock: true, timer: true },
    Minimal: { coordinates: false, direction: false, speedometer: false, clock: false, timer: false }
  };
  settings.modules = { ...presets[settings.profile] };
  renderSettings();
  await persist();
}));
document.getElementById("play").addEventListener("click", async () => {
  playHint.textContent = "Solicitando apertura de Minecraft...";
  const result = await window.nxx.launch();
  playHint.textContent = result.message;
});
document.getElementById("install-hud").addEventListener("click", async () => {
  const installStatus = document.getElementById("install-status");
  installStatus.textContent = "Instalando NXX Ice HUD...";
  const result = await window.nxx.installHud();
  installStatus.textContent = result.message;
  installStatus.dataset.state = result.ok ? "success" : "error";
});
