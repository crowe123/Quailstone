#!/usr/bin/env bash
# Creates an isolated working copy for one writer so parallel builds never share dist/ or .astro/.
# Usage: scripts/workcopy.sh <name>   ->  prints the path of the copy
set -euo pipefail
REPO="$(cd "$(dirname "$0")/.." && pwd)"
DEST="${WORKCOPY_ROOT:-/tmp/claude-0/s/411073152650/scratchpad/writers}/$1"
rm -rf "$DEST" && mkdir -p "$DEST"
tar -C "$REPO" --exclude=./node_modules --exclude=./dist --exclude=./.git --exclude=./.astro --exclude=./.astro-cache --exclude=./.image-cache -cf - . | tar -C "$DEST" -xf -
ln -sfn "$REPO/node_modules" "$DEST/node_modules"
echo "$DEST"
