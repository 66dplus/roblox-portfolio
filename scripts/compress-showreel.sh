#!/bin/bash
# Visually lossless web encodes for the ShowReel.
# CRF 22 + faststart: typically ~50% smaller than source at the same resolution.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p assets/showreel

items=(
  "scooter-life/scooter-trick-library.mp4"
  "scooter-life/the-foundry-concept.mp4"
  "scooter-life/bmx-four-tricks.mp4"
  "dummy-mutants/gameplay-trailer.mp4"
  "dummy-mutants/mutant-fusion-concept.mp4"
  "locked/robot-attacks.mp4"
  "locked/dog-attacks.mp4"
  "locked/utility-encounter.mp4"
)

for rel in "${items[@]}"; do
  name="$(basename "$rel")"
  echo "encoding $rel"
  ffmpeg -y -v error -i "assets/$rel" \
    -vf "scale='min(1280,iw)':-2" \
    -c:v libx264 -preset slow -crf 22 -pix_fmt yuv420p \
    -c:a aac -b:a 96k -movflags +faststart \
    "assets/showreel/$name"
done

echo "done"
ls -lh assets/showreel/*.mp4
