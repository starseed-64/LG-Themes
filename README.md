<p align="center">
  <img src="docs/logo-banner.svg" alt="LG Themes" width="430">
</p>

<br>

<p align="center">
  <strong>Home bar themes for rooted LG webOS TVs.<br>New colours and completely new layouts, installed with one click through <a href="https://github.com/starseed-64/LG-Injector">LG Injector</a>.</strong>
</p>

<br>
<br>

<p align="center">
  <img src="screenshots/side-rail.jpg" alt="Side Rail theme on an LG OLED C9" width="900">
</p>

<p align="center"><sub>Real screenshot from an LG OLED55C97LA (webOS 4.5) running the Side Rail theme.</sub></p>

<br>

> [!IMPORTANT]
> **LG Themes needs [LG Injector](https://github.com/starseed-64/LG-Injector).** This repository only contains the themes. LG Injector is the app on your computer that connects to the TV and installs them. Install LG Injector first.

<br>

---

<br>

## The themes

| | Theme | What it changes |
| --- | --- | --- |
| <img src="screenshots/side-rail.jpg" width="280"> | **Side Rail**<br><sub>Layout + colours</sub> | A Netflix-style vertical menu. Your apps move into a slim rail on the left, the focused app grows and shows its name. **Up / Down** move through the rail, **Right** jumps into the preview row, **Down** comes back. |
| <img src="screenshots/glass-dock.jpg" width="280"> | **Glass Dock**<br><sub>Layout + colours</sub> | A floating, rounded glass dock instead of the slanted bar. Rounded icons with room to breathe, the focused icon grows with its name underneath. |
| <img src="screenshots/neon-grid.jpg" width="280"> | **Neon Grid**<br><sub>Layout + colours</sub> | Straight cyberpunk cards with gaps over a violet fade. The focused card gets a neon-pink frame and glow, with a cyan line above the preview row. |
| <img src="screenshots/neon-city.jpg" width="280"> | **Neon City**<br><sub>Colours</sub> | Keeps LG's slanted bar, repainted for a cyberpunk night: violet-black tiles, a hot-pink focused tile, and pink and cyan neon lines. |
| <img src="screenshots/oled-noir.jpg" width="280"> | **OLED Noir**<br><sub>Colours</sub> | True black for OLED panels. Icons float on switched-off pixels, the focused tile lifts as a dark grey card, focus borders are white. |
| <img src="screenshots/stock.jpg" width="280"> | **LG Stock**<br><sub>Built in</sub> | The original look. Always one click away with **Restore stock Home**. |

<br>

---

<br>

## Install a theme, step by step

### 1. Get LG Injector running

Follow the [LG Injector Quick Start](https://github.com/starseed-64/LG-Injector#quick-start). In short:

1. Your TV must be rooted with the **Homebrew Channel** and have **SSH** enabled.
2. Download LG Injector and double-click **`Start LG Injector.command`** (macOS) or **`Start LG Injector.bat`** (Windows).
3. Your browser opens **http://127.0.0.1:4747**. Open **TV Connection**, enter your TV's IP address and click **Save & Test Connection**.

You need **LG Injector 1.1.0 or newer**. Older versions do not have the **Themes** button.

### 2. Download the theme pack

Go to [**Releases**](https://github.com/starseed-64/LG-Themes/releases/latest) and download **`LG-Themes-vX.Y.Z.zip`**. Do not unzip it.

### 3. Import it into LG Injector

1. In LG Injector, click **Themes** in the top bar.
2. Click **Import theme pack (.zip)** and pick the zip you just downloaded.
3. All themes appear as cards with a preview.

### 4. Apply a theme

1. Click **Apply to TV** on the theme you want.
2. Wait about 15 to 30 seconds. The Home bar on your TV restarts once and comes back in the new style.
3. LG Injector shows a screenshot taken straight from the TV, so you can see the result without walking over.

Switching to another theme works the same way: click **Apply to TV** on it.

### 5. Go back to LG's original look

Click **Restore stock Home** in the Themes panel. The theme is removed and the original Home bar comes back.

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
npm run build                                  # writes dist/LG-Themes-vX.Y.Z.zip
node scripts/build.mjs --stock path/to/qml     # also checks every patch against a copy of your TV's launcher
```

Each patch says how often its anchor must match (`count`). LG Injector checks the same counts on the TV before applying.

<br>

---

<br>

## Credits

Background photo in the screenshots by [Noam Almosnino](https://unsplash.com/photos/mlD9zI7FIhk) on Unsplash. LG, webOS and all app names and logos belong to their owners. This project is not affiliated with LG Electronics.
