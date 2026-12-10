#!/usr/bin/env bash
# Rebuild the font files from a full Noto Naskh Arabic (2.021 or newer has U+20C1).
# pip install fonttools brotli
set -euo pipefail
REG=${1:?path to NotoNaskhArabic-Regular.ttf}
BOLD=${2:-}
cd "$(dirname "$0")/../fonts"
pyftsubset "$REG" --unicodes=U+20C1 --flavor=woff2 --output-file=riyal.woff2
pyftsubset "$REG" --unicodes=U+20C1 --output-file=riyal.ttf
[ -n "$BOLD" ] && pyftsubset "$BOLD" --unicodes=U+20C1 --flavor=woff2 --output-file=riyal-bold.woff2
ls -l riyal*
