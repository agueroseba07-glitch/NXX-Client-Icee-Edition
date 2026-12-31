const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("nxx", Object.freeze({
  version: "0.5.0",
  platform: process.platform,
  installHud: () => ipcRenderer.invoke("nxx:install-hud"),
  launch: () => ipcRenderer.invoke("nxx:launch")
}));
