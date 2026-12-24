#!/bin/sh
set -eu
site=$(docker inspect -f '{{range .Mounts}}{{if eq .Destination "/usr/share/nginx/html"}}{{.Source}}{{end}}{{end}}' edison-parkgolf)
test -n "$site"
test -f "$site/index.html"
docker compose version >/dev/null
mkdir -p "$HOME/.config"
envfile="$HOME/.config/edison-mail.env"
if [ ! -f "$envfile" ] || [ "${RESET_MAIL_PASSWORD:-0}" = 1 ]; then
  printf 'Gmail app password for kerylaw73@gmail.com: ' >/dev/tty
  stty -echo </dev/tty
  trap 'stty echo </dev/tty' EXIT HUP INT TERM
  IFS= read -r password </dev/tty
  password=$(printf '%s' "$password" | tr -d ' ')
  stty echo </dev/tty
  trap - EXIT HUP INT TERM
  printf '\n' >/dev/tty
  case "$password" in *[!a-zA-Z0-9\ ]*|'') echo "Invalid app password"; exit 1;; esac
  if [ "${#password}" -ne 16 ]; then echo "Gmail app password must be 16 characters."; exit 1; fi
  umask 077
  printf 'SMTP_USER=kerylaw73@gmail.com\nSMTP_PASSWORD=%s\n' "$password" >"$envfile"
  chmod 600 "$envfile"
  unset password
fi
export EDISON_SITE="$site"
docker compose -f mail-compose.yml up -d --build
if ! docker inspect -f '{{json .NetworkSettings.Networks}}' edison-parkgolf | grep -q edison-mail-network; then
  docker network connect edison-mail-network edison-parkgolf
fi
backup=$(mktemp "$HOME/nginx-default.XXXXXXXX")
docker cp edison-parkgolf:/etc/nginx/conf.d/default.conf "$backup"
docker cp nginx-mail.conf edison-parkgolf:/etc/nginx/conf.d/default.conf
if ! docker exec edison-parkgolf nginx -t; then
  docker cp "$backup" edison-parkgolf:/etc/nginx/conf.d/default.conf
  exit 1
fi
docker exec edison-parkgolf nginx -s reload
export SITE_DIR="$site"
install -m 644 contact.html "$site/contact.html.new"
mv "$site/contact.html.new" "$site/contact.html"
curl -fsS http://127.0.0.1:8088/api/contact/status
echo
echo "Mail service configured. SMTP delivery requires a valid Gmail app password."
