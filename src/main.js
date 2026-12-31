const { app, BrowserWindow, shell, ipcMain } = require("electron");
const path = require("node:path");
const fs = require("node:fs/promises");

const PACK_NAME = "NXX-Ice-HUD";
const PACK_SOURCE = path.join(__dirname, "..", "resources", PACK_NAME);

function bedrockDataPath() {
  if (process.platform !== "win32" || !process.env.LOCALAPPDATA) return null;
  return path.join(process.env.LOCALAPPDATA, "Packages", "Microsoft.MinecraftUWP_8wekyb3d8bbwe", "LocalState", "games", "com.mojang");
}

ipcMain.handle("nxx:detect", async () => {
  if (process.platform !== "win32") return { found: false, message: "La detección automática está disponible en Windows 10/11." };
  const candidates = [
    bedrockDataPath(),
    process.env.APPDATA && path.join(process.env.APPDATA, "Minecraft Bedrock"),
    process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, "Packages", "Microsoft.MinecraftWindowsBeta_8wekyb3d8bbwe", "LocalState", "games", "com.mojang")
  ].filter(Boolean);
  for (const candidate of candidates) {
    try { await fs.access(candidate); return { found: true, path: candidate, message: "Se encontraron datos de Minecraft Bedrock." }; } catch {}
  }
  return { found: false, message: "No se detectaron datos de Bedrock. Abre Minecraft una vez y vuelve a comprobar." };
});

ipcMain.handle("nxx:install-hud", async () => {
  const root = bedrockDataPath();
  if (!root) return { ok: false, message: "La instalación automática está preparada para Minecraft Bedrock de Microsoft Store en Windows." };
  try {
    await fs.access(root);
    const target = path.join(root, "development_behavior_packs", PACK_NAME);
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.rm(target, { recursive: true, force: true });
    await fs.cp(PACK_SOURCE, target, { recursive: true });
    return { ok: true, message: "NXX Ice HUD instalado. Activa el pack en los ajustes del mundo; habilita Script API si tu versión lo solicita." };
  } catch {
    return { ok: false, message: "No encontré los datos de Minecraft Bedrock de Microsoft Store. Abre Minecraft una vez y vuelve a intentarlo. Preview y otras instalaciones usan rutas distintas." };
  }
});

ipcMain.handle("nxx:launch", async () => {
  try {
    await shell.openExternal("minecraft:");
    return { ok: true, message: "Se solicitó abrir Minecraft mediante Windows. Si no se abrió, inicia Minecraft desde Inicio." };
  } catch {
    return { ok: false, message: "Windows no pudo abrir Minecraft automáticamente. Inícialo desde el menú Inicio." };
  }
});

ipcMain.handle("nxx:settings:load", async () => {
  try { return JSON.parse(await fs.readFile(path.join(app.getPath("userData"), "settings.json"), "utf8")); }
  catch { return {}; }
});
ipcMain.handle("nxx:settings:save", async (_event, settings) => {
  if (!settings || typeof settings !== "object" || Array.isArray(settings)) return { ok: false };
  const safe = { profile: String(settings.profile || "Ice"), modules: settings.modules && typeof settings.modules === "object" ? settings.modules : {} };
  await fs.mkdir(app.getPath("userData"), { recursive: true });
  await fs.writeFile(path.join(app.getPath("userData"), "settings.json"), JSON.stringify(safe, null, 2), "utf8");
  return { ok: true };
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1120, height: 760, minWidth: 900, minHeight: 620,
    backgroundColor: "#0b1420", title: "NXX Client - Ice Edition",
    webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  win.loadFile(path.join(__dirname, "index.html"));
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https://")) shell.openExternal(url);
    return { action: "deny" };
  });
}

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
