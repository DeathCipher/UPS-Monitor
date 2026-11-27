# UPS Monitor website

Static download site for UPS Monitor. No build step.

```
index.html                  Overview and download
pages/install.html          Install steps and checksum
assets/css/                 norrvik.css (font), style.css (tokens/base), components.css
assets/javascript/          theme.js (system/light/dark), main.js (copy checksum, platform notice)
assets/images/              icon.png, icon.ico
assets/downloads/upsmon.msi The installer
```

## Updating the installer
1. Replace `assets/downloads/upsmon.msi`.
2. Run `sha256sum assets/downloads/upsmon.msi` (or `Get-FileHash` on Windows).
3. Update the checksum in `pages/install.html`, and the version and size in `index.html` and `pages/install.html`.

## Fonts
Norrvik is loaded from `https://deathcipher.github.io/Website-Fonts/` via `assets/css/norrvik.css`. No local `Fonts/` folder is needed.

## Hosting
Deploy as-is to GitHub Pages. All folder and file names are lowercase to avoid case-sensitive 404s. The `.msi` is about 32 MB, under GitHub's 100 MB file limit.
