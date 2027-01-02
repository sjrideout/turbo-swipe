#!/usr/bin/env bash
set -euo pipefail
ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT_DIR"

npm --workspace=packages/shared run build
npm --workspace=client run build
npm run kit
npm run offline
touch client/dist/.nojekyll

TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT
cp -R client/dist/. "$TMP_DIR/"

(
  cd "$TMP_DIR"
  git init -b gh-pages
  git add -A
  git commit -m "Publish Turbo Swipe to GitHub Pages"
  git remote add origin "$(git -C "$ROOT_DIR" remote get-url origin)"
  git push -f origin gh-pages
)
echo "Published client/dist to gh-pages!"
