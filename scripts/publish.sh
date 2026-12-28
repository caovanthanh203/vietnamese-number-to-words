#!/usr/bin/env bash
# Publish các package trong monorepo (theo thứ tự phụ thuộc: core trước).
#
# Dùng:
#   scripts/publish.sh                 # publish tất cả package có version mới
#   scripts/publish.sh --dry-run       # chỉ xem (npm pack --dry-run)
#   scripts/publish.sh --otp=123456    # kèm OTP 2FA
#   scripts/publish.sh so-thanh-chu    # chỉ publish 1 package
#
# Token đọc từ /data/secrets/npm/token.txt (không in ra). Bỏ qua package đã có version trên npm.
set -euo pipefail
cd "$(dirname "$0")/.."

DRY=0
OTP=""
ONLY=()
for arg in "$@"; do
  case "$arg" in
    --dry-run) DRY=1 ;;
    --otp=*) OTP="${arg#--otp=}" ;;
    -*) echo "Tham số lạ: $arg" >&2; exit 2 ;;
    *) ONLY+=("$arg") ;;
  esac
done

export NPM_TOKEN="$(cat /data/secrets/npm/token.txt)"
printf 'registry=https://registry.npmjs.org/\n//registry.npmjs.org/:_authToken=${NPM_TOKEN}\n' > .npmrc
trap 'rm -f .npmrc' EXIT

ORDER=(vietnamese-number-to-words so-thanh-chu vnd-in-words vietnamese-words-to-number vietnamese-date-words)

echo "== Chạy test toàn monorepo =="
npm test >/dev/null
echo "ok"

for name in "${ORDER[@]}"; do
  dir="packages/$name"
  [ -f "$dir/package.json" ] || { echo "!! thiếu $dir"; exit 1; }

  if [ ${#ONLY[@]} -gt 0 ]; then
    match=0
    for o in "${ONLY[@]}"; do [ "$o" = "$name" ] && match=1; done
    [ $match -eq 1 ] || continue
  fi

  version="$(node -p "require('./$dir/package.json').version")"
  published="$(npm view "$name@$version" version 2>/dev/null || true)"

  if [ "$published" = "$version" ]; then
    echo "== $name@$version đã có trên npm — bỏ qua"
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

echo "== Xong. Kiểm tra: node scripts/seo-audit.mjs --npm"
