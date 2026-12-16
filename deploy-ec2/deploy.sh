#!/bin/sh
# Roda no Mac. Envia docs/ (build estático) para a EC2 em uma pasta nova de release.
# Uso: sh deploy-ec2/deploy.sh usuario@IP_DA_EC2 [/caminho/chave.pem]
set -eu
HOST="${1:?uso: deploy.sh usuario@host [chave.pem]}"; KEY="${2:-}"
cd "$(dirname "$0")/.."
[ "${SKIP_BUILD:-0}" = 1 ] || npm run build   # gera docs/ a partir do repo (rode só quando a revisão do conteúdo acabar)
[ -f docs/index.html ] || { echo "docs/index.html não existe (rode npm run build)"; exit 1; }
REL="$(date +%Y%m%d-%H%M%S)"
SSH="ssh ${KEY:+-i $KEY}"
$SSH "$HOST" "sudo mkdir -p /var/www/sonnar-landing/releases/$REL && sudo chown -R \$(id -un) /var/www/sonnar-landing"
rsync -az --delete -e "$SSH" docs/ "$HOST:/var/www/sonnar-landing/releases/$REL/"
scp ${KEY:+-i $KEY} deploy-ec2/nginx/sonnar-landing.conf deploy-ec2/apply-nginx.sh deploy-ec2/rollback.sh "$HOST:/tmp/"
echo "Release $REL enviada. Agora, na EC2:  sudo sh /tmp/apply-nginx.sh $REL /etc/nginx/ARQUIVO-DO-SITE"
