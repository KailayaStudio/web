#!/bin/zsh
# Generate ONE image with the local Codex CLI's built-in image tool.
#
# Usage:
#   gen-image.sh <out.png> <portrait|landscape|square> <prompt-file> [role:path ...]
#
# Sizes: portrait 1024x1536, landscape 1536x1024, square 1024x1024 (these are the maximums).
#
# Optional reference images, each prefixed with its role:
#   product:/abs/path.png   the image shows THE EXACT OBJECT to depict again (keeps a product identical across shots)
#   style:/abs/path.png     the image shows a DIFFERENT object; copy only its backdrop, light, framing and mood
#                           (the series anchor for packshots is scripts/images/style-anchor.png)
#   logo:/abs/path.png      the brand emblem, to appear small (e.g. gold foil on a box lid)
#   scene:/abs/path.png     the image shows THE SAME SCENE; recreate it recomposed for the new frame/orientation
#
# Exit codes: 0 ok · 1 generation failed · 2 bad arguments · 3 rate/usage limited after retries
# Takes roughly 30–60 seconds. Safe to run several in parallel (background them with & and `wait`).
set -u
if [ $# -lt 3 ]; then
  sed -n '2,16p' "$0" >&2
  exit 2
fi
OUT="$1"; ORIENT="$2"; PROMPT_FILE="$3"; shift 3
case "$ORIENT" in
  portrait) SIZE="portrait orientation, 1024x1536" ;;
  landscape) SIZE="landscape orientation, 1536x1024" ;;
  square) SIZE="square, 1024x1024" ;;
  *) echo "orientation must be portrait|landscape|square" >&2; exit 2 ;;
esac
[ -f "$PROMPT_FILE" ] || { echo "prompt file not found: $PROMPT_FILE" >&2; exit 2; }
mkdir -p "$(dirname "$OUT")" || exit 2
OUT_ABS="$(cd "$(dirname "$OUT")" && pwd)/$(basename "$OUT")"

WORK="$(mktemp -d /tmp/kailaya-gen.XXXXXX)"
IMG_ARGS=()
NOTES=""
N=0
for spec in "$@"; do
  role="${spec%%:*}"; ref="${spec#*:}"
  [ -f "$ref" ] || { echo "reference image not found: $ref" >&2; exit 2; }
  N=$((N+1))
  IMG_ARGS+=(-i "$ref")
  case "$role" in
    product) NOTES="${NOTES}
- Attached image ${N} shows THE EXACT PRODUCT. The new photograph must depict that same physical object — same materials, colours, proportions, and the same number and arrangement of elements — only re-photographed as described below. It is a new photograph, not a crop or filter of the reference." ;;
    style) NOTES="${NOTES}
- Attached image ${N} is a STYLE reference showing a DIFFERENT object. Do NOT reproduce that object. Match only its backdrop colour and surface texture, its light direction and shadow softness, its camera angle, framing and overall mood, so the new image belongs to the same series." ;;
    logo) NOTES="${NOTES}
- Attached image ${N} is the brand emblem (a thin ring enclosing a mountain above a lotus, with a small star at the top). Where the prompt asks for an emblem, reproduce this mark faithfully, small and restrained, WITHOUT the lettering beneath it." ;;
    scene) NOTES="${NOTES}
- Attached image ${N} shows THE SAME SCENE. Recreate that scene faithfully — same objects, setting, light and mood — recomposed for the new frame and orientation described below." ;;
    *) echo "unknown reference role '$role' (use product:, style:, logo: or scene:)" >&2; exit 2 ;;
  esac
done

{
  echo "Use your built-in image generation tool to create exactly ONE image, ${SIZE}."
  if [ -n "$NOTES" ]; then
    echo
    echo "How to use the attached reference image(s):${NOTES}"
  fi
  echo
  echo "IMAGE PROMPT:"
  cat "$PROMPT_FILE"
  echo
  echo "After generating, copy the resulting PNG file to ./out.png in the current working directory. Then reply with only the word DONE. Do not write any other files and do nothing else."
} > "$WORK/prompt.txt"

cd "$WORK"
LOG="$WORK/codex.log"
ATTEMPT=1
LIMITED=0
while [ $ATTEMPT -le 4 ]; do
  codex exec --skip-git-repo-check --ephemeral -s workspace-write -c model_reasoning_effort="low" "${IMG_ARGS[@]}" - < "$WORK/prompt.txt" > "$LOG" 2>&1
  CODE=$?
  if [ -s "$WORK/out.png" ]; then
    mv "$WORK/out.png" "$OUT_ABS"
    cp "$PROMPT_FILE" "${OUT_ABS%.png}.prompt.txt" 2>/dev/null
    echo "OK $OUT_ABS"
    rm -rf "$WORK"
    exit 0
  fi
  if grep -qiE "rate limit|usage limit|quota|too many requests|\b429\b|overloaded|try again" "$LOG"; then
    LIMITED=1
    echo "attempt $ATTEMPT: limited/overloaded — waiting before retry" >&2
    /bin/sleep $(( 40 * ATTEMPT ))
  else
    echo "attempt $ATTEMPT failed (codex exit $CODE); log tail:" >&2
    tail -8 "$LOG" >&2
    [ $ATTEMPT -ge 2 ] && break
  fi
  ATTEMPT=$((ATTEMPT+1))
done
cp "$LOG" "${OUT_ABS%.png}.codex-error.log" 2>/dev/null
rm -rf "$WORK"
[ $LIMITED -eq 1 ] && { echo "RATE_LIMITED" >&2; exit 3; }
exit 1
