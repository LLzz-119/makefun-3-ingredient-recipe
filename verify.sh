#!/bin/sh
set -e
cd "$(dirname "$0")"
rm -rf /tmp/ingredient-out
MAKEFUN_OUTPUT_DIR=/tmp/ingredient-out node main.ts
cat /tmp/ingredient-out/entry.txt
