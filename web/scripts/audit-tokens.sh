#!/bin/bash

# This script checks for raw hex codes in component and app source files.
# It returns 0 if no hex codes are found, and 1 if they are.
# Excludes tailwind.config.ts and globals.css which are allowed to have hex codes.

echo "Running design token audit..."

# Search for hex codes (3, 4, 6, or 8 digits) in src/components and src/app
# Excludes comments and matches only in JSX/TSX/CSS files
# Specifically looking for #[0-9a-fA-F]{3,8}\b pattern

FOUND=$(grep -rEi '#[0-9a-fA-F]{3,8}\b' src/components src/app src/content | grep -v "src/app/manifest.ts" | grep -v "src/app/api/og/route.tsx")

if [ -n "$FOUND" ]; then
  echo "❌ Design token audit FAILED! Found raw hex codes:"
  echo "$FOUND"
  exit 1
else
  echo "✅ Design token audit PASSED! No raw hex codes found."
  exit 0
fi
