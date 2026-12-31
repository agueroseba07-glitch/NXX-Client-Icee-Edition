const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("nxx", Object.freeze({
  version: "0.5.0",
  platform: process.platform
}));
