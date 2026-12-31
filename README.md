# NXX Client – Ice Edition

**Version:** 0.5.0 (development)  
**Target:** Minecraft Bedrock for Windows 10/11  
**Current implementation:** Electron launcher + NXX Ice HUD behavior pack

## Implemented in this commit
- Windows desktop launcher shell.
- **JUGAR** requests Minecraft launch through the registered Windows `minecraft:` protocol.
- **INSTALAR NXX ICE HUD** copies the behavior pack to the standard Microsoft Store Bedrock development behavior-packs folder.
- NXX Ice HUD displays player coordinates, cardinal direction and dimension through the Bedrock Script API.
- Build workflow produces a Windows NSIS installer on pushes to `main`, manual dispatch, and version tags.

## Install and use the HUD
1. Install and open the NXX Client launcher.
2. Close Minecraft if it is running.
3. Click **INSTALAR NXX ICE HUD**.
4. Open Minecraft, edit a world and activate **NXX Ice HUD** under Behavior Packs.
5. Enable required Script API/experimental options if prompted by your Bedrock version.
6. Join the world.

The automatic installer currently targets the Microsoft Store/Gaming Services Bedrock package path. Minecraft Preview and alternate launchers may use different data folders.

## Current limitations — stated honestly
- The HUD is a behavior-pack add-on, not a native injected client.
- The first module is coordinates/direction/dimension. Further HUD and PvP modules are not yet implemented.
- No shader, renderer optimization, FPS boost, replay system or Distant Horizons integration is included yet.
- Distant Horizons Bedrock requires its own compatible LeviLamina/mod-loader setup and exact game-version matching; it is not silently bundled here.
- The Script API dependency is declared as `@minecraft/server` 2.0.0. If the installed Bedrock release does not provide it, the manifest must be matched to that release.

## Build
GitHub Actions builds the Windows installer on a Windows runner. A source commit is not itself an installer; download the `.exe` only from a successful Actions run artifact or published release.

## Principles
No DLL injection, game-memory modification, anti-cheat bypass, copied proprietary client code, or fake feature claims.
