#!/bin/sh
# Roda na EC2, como root. Uso: sudo sh /tmp/apply-nginx.sh RELEASE /etc/nginx/ARQUIVO-DO-SITE
# Faz backup, ativa a release, inclui o snippet, testa (nginx -t) e recarrega. Se falhar, desfaz sozinho.
set -eu
REL="${1:?release}"; SITE="${2:?arquivo do server de sonnar.live}"
D=/var/www/sonnar-landing; B=/var/backups/sonnar-nginx-$(date +%Y%m%d-%H%M%S)
[ -d "$D/releases/$REL" ] || { echo "release não existe"; exit 1; }
mkdir -p "$B" /etc/nginx/snippets
cp -a "$SITE" "$B/site.conf.bak"
echo "$SITE" > "$B/site.path"
readlink "$D/current" > "$B/prev-release" 2>/dev/null || true
cp /tmp/sonnar-landing.conf /etc/nginx/snippets/sonnar-landing.conf
ln -sfn "$D/releases/$REL" "$D/current"
INC="include /etc/nginx/snippets/sonnar-landing.conf;"
if ! grep -qF "$INC" "$SITE"; then
  # insere logo após a 1a linha server_name que contenha sonnar.live
  sed -i "0,/server_name.*sonnar\.live.*;/s//&\n    $INC/" "$SITE"
fi
grep -qF "$INC" "$SITE" || { echo "não achei server_name sonnar.live em $SITE; inclua a linha manualmente: $INC"; cp -a "$B/site.conf.bak" "$SITE"; exit 1; }
if nginx -t && systemctl reload nginx; then
  echo "OK. Backup em $B. Rode: sh smoke.sh https://sonnar.live compare"
else
  echo "FALHOU: desfazendo"; cp -a "$B/site.conf.bak" "$SITE"; nginx -t && systemctl reload nginx; exit 1
fi
echo "$B" > /var/backups/sonnar-nginx-last
