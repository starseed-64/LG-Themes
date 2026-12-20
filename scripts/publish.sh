#!/bin/sh
# Pushes LG Injector and LG Themes, then publishes the LG Themes release with the theme-pack zip and one zip per theme.
# Needs the GitHub CLI signed in once: brew install gh && gh auth login
set -e
cd "$(dirname "$0")/.."
VERSION=$(node -p "require('./package.json').version")
gh auth setup-git
git -C "${LGI_DIR:-../LG Injector}" push origin main
git push -u origin main
git push origin "v$VERSION"
gh release create "v$VERSION" "dist/LG-Themes-v$VERSION.zip" dist/LG-Theme-*-v"$VERSION".zip \
  --repo starseed-64/LG-Themes \
  --title "LG Themes v$VERSION" \
  --notes-file "scripts/release-notes-v$VERSION.md"
gh repo edit starseed-64/LG-Themes \
  --add-topic webos --add-topic lg-tv --add-topic themes --add-topic homebrew-channel
