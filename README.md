# AdigunIoT

[Read the proposed product brief and build prompt](PROPOSED%20PROMPT.md).

## Product landing and Studio

The public root is the AdigunIoT landing page. `/#studio` opens an actual existing mini-site inside the fixed viewport product shell. Experiences searches a generated catalogue of 457 registered mini-site entries (448 standalone entries and nine embedded entries). This count is distinct from AdigunBored's playable destinations and the portfolio's 10,000 planned positions. `node scripts/build-studio-catalog.mjs --check` verifies the catalogue against the original executable registry.

Every existing `/sites/` URL and portfolio preview route is preserved. Original root `#demo/...`, `#category/...`, `#collection/...`, `#slot/...` and `#home` bookmarks still resolve to their existing portfolio. The portfolio's existing copilot remains available there with its original independent scope. Studio uses native controls and does not connect physical devices or claim an AI/network backend. Restart reloads the current experience; use its own save/export controls before restarting.
