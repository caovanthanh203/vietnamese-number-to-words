#!/usr/bin/env bash
# Publish the monorepo packages (in dependency order: core first).
#
# Usage:
#   scripts/publish.sh                 # publish every package with a new version
#   scripts/publish.sh --dry-run       # preview only (npm publish --dry-run)
#   scripts/publish.sh --otp=123456    # include the 2FA OTP
#   scripts/publish.sh so-thanh-chu    # publish a single package
#
# The token is read from /data/secrets/npm/token.txt (never printed). Packages whose version
# already exists on npm are skipped.
set -euo pipefail
cd "$(dirname "$0")/.."

DRY=0
OTP=""
ONLY=()
for arg in "$@"; do
  case "$arg" in
    --dry-run) DRY=1 ;;
    --otp=*) OTP="${arg#--otp=}" ;;
    -*) echo "Unknown argument: $arg" >&2; exit 2 ;;
    *) ONLY+=("$arg") ;;
  esac
done

export NPM_TOKEN="$(cat /data/secrets/npm/token.txt)"
printf 'registry=https://registry.npmjs.org/\n//registry.npmjs.org/:_authToken=${NPM_TOKEN}\n' > .npmrc
trap 'rm -f .npmrc' EXIT

ORDER=(vietnamese-number-to-words so-thanh-chu vnd-in-words vietnamese-words-to-number vietnamese-date-words)

echo "== Running the monorepo test suite =="
npm test >/dev/null
echo "ok"

for name in "${ORDER[@]}"; do
  dir="packages/$name"
  [ -f "$dir/package.json" ] || { echo "!! missing $dir"; exit 1; }

  if [ ${#ONLY[@]} -gt 0 ]; then
    match=0
    for o in "${ONLY[@]}"; do [ "$o" = "$name" ] && match=1; done
    [ $match -eq 1 ] || continue
  fi

  version="$(node -p "require('./$dir/package.json').version")"
  published="$(npm view "$name@$version" version 2>/dev/null || true)"

  if [ "$published" = "$version" ]; then
    echo "== $name@$version already on npm — skipped"
    continue
  fi

  echo "== $name@$version =="
  (
    cd "$dir"
    if [ "$DRY" -eq 1 ]; then
      npm publish --access public --dry-run ${OTP:+--otp="$OTP"}
    else
      npm publish --access public ${OTP:+--otp="$OTP"}
    fi
  )
done

echo "== Done. Verify with: node scripts/seo-audit.mjs --npm"
