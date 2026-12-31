# NXX Client – Ice Edition

**Version:** 0.5.0 (development)  
**Target:** Minecraft Bedrock Edition on Windows 10 and Windows 11  
**Design direction:** ice-blue, white and graphite  
**Priority:** balance between features and performance

NXX Client is a modular companion/launcher project for Minecraft Bedrock. The first milestone focuses on a safe desktop launcher foundation and supported Bedrock add-on functionality.

## Project principles

- Use documented Minecraft Bedrock Script API and add-on capabilities.
- Keep optional modules disabled until enabled by the user.
- Prefer low overhead and load features only when needed.
- Keep Minecraft Retail and Preview profiles separate.
- Do not inject DLLs, modify game memory, or bypass anti-cheat.
- Do not claim native rendering, shader, replay, or long-distance LOD support until implemented and tested.

## Planned modules

- **NXX HUD:** coordinates, direction, speed, world clock, session timer and dimension.
- **NXX PvP:** supported HUD elements such as keystrokes, CPS and armor display where platform APIs permit.
- **NXX Performance:** lightweight profiles and configurable module loading.
- **NXX Horizon:** research track for legitimate long-distance rendering integration; not part of the initial feature promise.
- **NXX Launcher:** Windows desktop shell, profiles, settings, Bedrock detection and launch workflow.

## Development status

This repository is the starting point for version 0.5.0. Features will be marked complete only after implementation and testing against the relevant Bedrock version.

## Build target

The Windows executable must be built and tested on a Windows runner. A source repository or launcher prototype is not itself an installable client.
