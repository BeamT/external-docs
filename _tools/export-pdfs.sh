#!/usr/bin/env bash
# Build the site and export the print-layout Guides to PDF with headless Chromium.
# Usage: _tools/export-pdfs.sh [output-dir]   (default: ~/Downloads)
# Needs: bundle, python3, chromium, pdfinfo. PORT overrides 4987.
set -euo pipefail
cd "$(dirname "$0")/.."
out="${1:-$HOME/Downloads}"; port="${PORT:-4987}"; site="$(mktemp -d)"
mkdir -p "$out"
# --baseurl "" keeps production URLs and QR codes on the printed page.
bundle exec jekyll build --baseurl "" -d "$site" >/dev/null
python3 -m http.server "$port" -d "$site" >/dev/null 2>&1 & server=$!
trap 'kill $server 2>/dev/null; rm -rf "$site"' EXIT
sleep 2
# ?product= is required: without it a Guide for both Products can print the chooser.
export_pdf() {
  chromium --headless=new --no-pdf-header-footer --virtual-time-budget=20000 \
    --print-to-pdf="$out/$1.pdf" "http://localhost:$port/$2" 2>/dev/null
  echo "$1: $(pdfinfo "$out/$1.pdf" | awk '/^Pages/{print $2}') pages"
}
export_pdf Focal-Home-Install-Duos         "install-duos/?product=home"
export_pdf Focal-Home-Install-Rails        "rail-installation/?product=home"
export_pdf Focal-Restaurant-Install-Rails  "rail-installation/?product=restaurant"
export_pdf Focal-Restaurant-Install-Hub    "install-hub/?product=restaurant"
export_pdf Focal-Restaurant-Install-Heaters "install-heaters/?product=restaurant"
export_pdf Focal-Restaurant-Assign-Heaters "register-assign-heaters/?product=restaurant"
export_pdf Focal-Safety-Clearances         "safety-and-clearances/?product=restaurant"
