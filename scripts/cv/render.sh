#!/usr/bin/env bash
# Builds the CV HTML and prints it to public/cv/*.pdf with headless Chrome.
# Usage (Git Bash): bash scripts/cv/render.sh
set -e
cd "$(dirname "$0")"
CHROME="${CHROME:-/c/Program Files/Google/Chrome/Application/chrome.exe}"
OUT=../../public/cv
node visual.cjs
for l in es en; do
  U=$(echo $l | tr a-z A-Z)
  "$CHROME" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=8000 \
    --print-to-pdf="$(cygpath -w "$PWD/$OUT/CV-Ignacio-Sanchez-Yuste-$U.pdf")" "file:///$(cygpath -m "$PWD/cv-$l.html")" 2>/dev/null
done
echo "PDFs en public/cv/"
