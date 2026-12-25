#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
chrome="${CHROME:-google-chrome}"

for lang in en fa; do
  "$chrome" --headless --no-sandbox --disable-gpu --no-pdf-header-footer \
    --print-to-pdf="$root/public/Mostafa-Gholami-CV-${lang^^}.pdf" \
    "file://$root/cv/cv-${lang}.html" >/dev/null 2>&1
  pdfinfo "$root/public/Mostafa-Gholami-CV-${lang^^}.pdf" | grep -E '^Pages:' | sed "s/^/${lang^^}: /"
done
