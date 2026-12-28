#!/usr/bin/env bash
# Publish vietnamese-number-to-words. Dùng: scripts/publish.sh <OTP 6 số> [--dry-run]
# Token đọc từ /data/secrets/npm/token.txt (không in ra).
set -euo pipefail
cd "$(dirname "$0")/.."
OTP="${1:-}"
DRY="${2:-}"
export NPM_TOKEN="$(cat /data/secrets/npm/token.txt)"
printf 'registry=https://registry.npmjs.org/\n//registry.npmjs.org/:_authToken=${NPM_TOKEN}\n' > .npmrc
trap 'rm -f .npmrc' EXIT
npm test >/dev/null
if [ "$DRY" = "--dry-run" ]; then
  npm publish --access public --dry-run --otp="$OTP"
elif [ -n "$OTP" ]; then
  npm publish --access public --otp="$OTP"
else
  npm publish --access public
fi
