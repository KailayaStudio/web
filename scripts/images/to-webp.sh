#!/bin/zsh
# Usage: to-webp.sh <in.png> <out.webp> [crop] [focus]
#   crop:  4x5  -> crop a 1024x1536 portrait to 1024x1280 (default for portrait sources)
#          keep -> no crop (default for landscape / square sources)
#   focus: top | center | bottom  (which part of the portrait to keep when cropping; default center)
# Writes a high-quality WebP and prints its size. Creates the output directory if needed.
set -eu
IN="$1"; OUT="$2"; CROP="${3:-auto}"; FOCUS="${4:-center}"
[ -f "$IN" ] || { echo "input not found: $IN" >&2; exit 2; }
W=$(sips -g pixelWidth "$IN" | awk '/pixelWidth/{print $2}')
H=$(sips -g pixelHeight "$IN" | awk '/pixelHeight/{print $2}')
mkdir -p "$(dirname "$OUT")"
if [ "$CROP" = "auto" ]; then
  if [ "$H" -gt "$W" ]; then CROP="4x5"; else CROP="keep"; fi
fi
ARGS=(-quiet -q 88 -m 6 -sharp_yuv -af)
if [ "$CROP" = "4x5" ]; then
  TH=$(( W * 5 / 4 ))
  if [ "$TH" -gt "$H" ]; then echo "source too short for 4:5 crop (${W}x${H})" >&2; exit 2; fi
  case "$FOCUS" in
    top) Y=0 ;;
    bottom) Y=$(( H - TH )) ;;
    *) Y=$(( (H - TH) / 2 )) ;;
  esac
  ARGS+=(-crop 0 "$Y" "$W" "$TH")
fi
cwebp "${ARGS[@]}" "$IN" -o "$OUT"
OW=$(sips -g pixelWidth "$OUT" | awk '/pixelWidth/{print $2}')
OH=$(sips -g pixelHeight "$OUT" | awk '/pixelHeight/{print $2}')
echo "OK $OUT ${OW}x${OH} $(( $(stat -f%z "$OUT") / 1024 ))KB"
