#!/bin/sh
# Roda na EC2, como root. Volta o nginx ao estado de antes do apply-nginx.sh.
set -eu
B="$(cat /var/backups/sonnar-nginx-last)"; SITE="$(cat "$B/site.path")"
cp -a "$B/site.conf.bak" "$SITE"
rm -f /etc/nginx/snippets/sonnar-landing.conf
nginx -t && systemctl reload nginx && echo "Rollback feito (site restaurado de $B)"
