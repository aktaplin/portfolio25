#!/bin/sh
# Starts the container and checks that the homepage opens, and that every case study
# file is refused without the password and served with it.
# Usage: scripts/check-container.sh [image]
set -eu

image=${1:-portfolio:latest}
port=8199
work=$(mktemp -d)
container=
trap 'if [ -n "$container" ]; then docker rm -f "$container" >/dev/null; fi; rm -rf "$work"' EXIT

docker run --rm "$image" htpasswd -nbB check check > "$work/htpasswd"
chmod 755 "$work"; chmod 644 "$work/htpasswd"
container=$(docker run -d -p "127.0.0.1:$port:80" \
  -v "$work/htpasswd:/usr/local/apache2/private/htpasswd:ro" "$image")

status() { curl -s --path-as-is --retry 5 --retry-all-errors --retry-delay 1 -o /dev/null -w '%{http_code}' "$@"; }
expect() {
  want=$1; shift
  got=$(status "$@") || true
  [ "$got" = "$want" ] || { echo "FAILED: expected $want, got $got: $*"; exit 1; }
}

site="http://127.0.0.1:$port"
expect 200 "$site/"

docker exec "$container" sh -c 'cd htdocs && find case-studies -type f' > "$work/files"
[ "$(wc -l < "$work/files")" -gt 5 ] || { echo "FAILED: the case studies are missing"; exit 1; }
while read -r file; do
  expect 401 "$site/$file"
  expect 401 -u check:wrong "$site/$file"
  expect 200 -u check:check "$site/$file"
done < "$work/files"

for path in case-studies case-studies/ case-studies/any-page/ //case-studies/index.html \
  ./case-studies/index.html x/../case-studies/index.html %63ase-studies/index.html; do
  expect 401 "$site/$path"
done
expect 200 -u check:check "$site/case-studies/innovation-transformation-WEX/"

echo "OK: $(wc -l < "$work/files") case study files need the password"
