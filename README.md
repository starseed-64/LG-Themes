<p align="center">
  <img src="docs/logo-banner.svg" alt="LG Themes" width="430">
</p>

<br>

<p align="center">
  <strong>New UI Themes for rooted LG webOS TVs.<br>New colours and completely new layouts, installed with one click through <a href="https://github.com/starseed-64/LG-Injector">LG Injector</a>.</strong>
</p>

<br>
<br>

<p align="center">
  <img src="screenshots/glass-dock-hideAppNames+hideSubmenu+hideRecent.jpg" alt="Glass Dock theme on an LG OLED C9" width="900">
</p>

<p align="center"><sub>Real screenshot from an LG OLED55C97LA (webOS 4.5): Glass Dock with app names, preview row and recent apps slot hidden.</sub></p>

<br>

> [!IMPORTANT]
> **LG Themes needs [LG Injector](https://github.com/starseed-64/LG-Injector).** This repository only contains the themes. LG Injector is the app on your computer that connects to the TV and installs them. Install LG Injector first.

<br>

---

<br>

## The themes

All screenshots are real captures from the TV, with all three options turned on: app names, preview row and recent apps slot hidden.

| | Theme | What it changes |
| --- | --- | --- |
| <img src="screenshots/glass-dock-hideAppNames+hideSubmenu+hideRecent.jpg" width="280"> | **Glass Dock**<br><sub>Layout + colours</sub> | A floating, rounded glass dock instead of the slanted bar. Rounded icons with room to breathe, the focused icon grows with its name underneath. |
| <img src="screenshots/side-rail-hideAppNames+hideSubmenu+hideRecent.jpg" width="280"> | **Side Rail**<br><sub>Layout + colours</sub> | A Netflix-style vertical menu. Your apps move into a slim rail on the left, the focused app grows and shows its name. **Up / Down** move through the rail. |
| <img src="screenshots/neon-city-hideAppNames+hideSubmenu+hideRecent.jpg" width="280"> | **Neon City**<br><sub>Colours</sub> | Keeps LG's slanted bar, repainted for a cyberpunk night: violet-black tiles, a hot-pink focused tile, and pink and cyan neon lines. |
| <img src="screenshots/oled-noir-hideAppNames+hideSubmenu+hideRecent.jpg" width="280"> | **OLED Noir**<br><sub>Colours</sub> | True black for OLED panels. Icons float on switched-off pixels, the focused tile lifts as a dark grey card, focus borders are white. |
| <img src="screenshots/stock-hideAppNames+hideSubmenu+hideRecent.jpg" width="280"> | **LG Stock**<br><sub>Built in</sub> | The original look. Always one click away with **Restore stock Home**. |

<br>

## Options

Three switches in LG Injector work with every theme, and with the stock Home bar too:

- **Hide app names**: only icons, no titles underneath. The icons move to the middle of the bar.
- **Hide the preview row**: removes the second menu above the app bar (recent videos, channels).
- **Hide the recent apps slot**: removes the "recently opened app" tile on the far left, so your apps start right after Search, Home and TV.

LG Injector shows the matching screenshot as you flip the switches, so you see the result before you apply it.

<br>

---

<br>

## Install a theme, step by step

1. **Set up LG Injector.** Follow the [LG Injector Quick Start](https://github.com/starseed-64/LG-Injector#quick-start). You need **LG Injector 1.2.0 or newer** for the options and previews.
2. **Download themes.** Open [**Releases**](https://github.com/starseed-64/LG-Themes/releases/latest) and download **`LG-Themes-vX.Y.Z.zip`** (all themes) or a single theme like **`LG-Theme-glass-dock-vX.Y.Z.zip`**. Do not unzip it.
3. **Import.** In LG Injector, click **Themes**, then **Import theme pack (.zip)** and pick the file.
4. **Choose.** Click a theme card and set the options. The preview shows how it will look.
5. **Apply.** Click **Apply to TV**. The Home bar restarts once (15 to 30 seconds) and LG Injector shows a capture straight from the TV.
6. **Go back any time.** Click **Restore stock Home**.

<br>

---

<br>

## Safety

- **Nothing on the TV's system partition is changed.** LG Injector copies the launcher's own files, edits the copy, and lays it over the original with a bind mount, the same way it handles wallpapers. Restoring removes the mount.
- **Every theme is applied against your TV's own files.** If a firmware update moved the code a theme expects, LG Injector refuses to apply it instead of producing a half-themed launcher.
- **Automatic rollback.** After applying, LG Injector checks a capture of the TV screen. If the Home bar did not draw, it restores the stock launcher on its own.
- **Firmware updates switch the theme off.** The theme only comes back after a reboot on the firmware it was applied on. After an LG update, apply it again.
- **Themes survive reboots** through `/var/lib/webosbrew/init.d/31-lginjector-theme`, which runs in the background and never delays startup.

<br>

---

<br>

## Compatibility

| TV | webOS | Status |
| --- | --- | --- |
| LG OLED55C97LA (C9) | 4.5 (4.10.2) | Tested, all themes |
| Other 2019 models (C9, E9, W9, B9, SM-series) | 4.5 | Should work, same launcher |
| Other webOS versions | any | Not tested. LG Injector refuses a theme if the launcher differs, so trying is safe. |

Tested something? Please [open an issue](https://github.com/starseed-64/LG-Themes/issues) with your model and webOS version.

<br>

---

<br>

## For theme authors

Themes are small JSON files with find-and-replace patches for LG's Home launcher (`/usr/palm/applications/com.webos.app.home/qml`). They are generated from [`src/themes.mjs`](src/themes.mjs) using the building blocks in [`src/recipes.mjs`](src/recipes.mjs).

```bash
npm run build                                  # writes dist/LG-Themes-vX.Y.Z.zip and one LG-Theme-<id>-vX.Y.Z.zip per theme
node scripts/build.mjs --stock path/to/qml     # also checks every patch against a copy of your TV's launcher
```

`./scripts/screenshots.sh <ids>` captures the screenshots for every option combo from a running LG Injector; the build adds them to each theme as option previews.

Each patch says how often its anchor must match (`count`). LG Injector checks the same counts on the TV before applying.

<br>

---

<br>

## Credits

Background photo in the screenshots by [Noam Almosnino](https://unsplash.com/photos/mlD9zI7FIhk) on Unsplash. LG, webOS and all app names and logos belong to their owners. This project is not affiliated with LG Electronics.
