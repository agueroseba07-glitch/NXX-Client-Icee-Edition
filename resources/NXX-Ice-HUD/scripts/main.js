import { system, world } from "@minecraft/server";
const UPDATE_INTERVAL = 10;
const CARDINALS = ["S","SW","W","NW","N","NE","E","SE"];
function directionFromYaw(yaw) {
  const normalized = ((yaw % 360) + 360) % 360;
  return CARDINALS[Math.round(normalized / 45) % 8];
}
function coordinate(value) { return Math.floor(value).toString(); }
system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    try {
      const p = player.location;
      const dimension = player.dimension.id.replace("minecraft:", "").toUpperCase();
      const facing = directionFromYaw(player.getRotation().y);
      const line = "§bNXX §fICE  §8| §fXYZ §b" + coordinate(p.x) + " " + coordinate(p.y) + " " + coordinate(p.z) + " §8| §fDIR §b" + facing + " §8| §fDIM §b" + dimension;
      player.onScreenDisplay.setActionBar(line);
    } catch {
      // Player may leave or change state while this tick runs.
    }
  }
}, UPDATE_INTERVAL);
