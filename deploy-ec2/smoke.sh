#!/bin/sh
# Roda em qualquer máquina (só curl). Uso:
#   sh smoke.sh https://sonnar.live snapshot   # ANTES: guarda status+hash das rotas da API/legais atuais
#   sh smoke.sh https://sonnar.live compare    # DEPOIS: API e rotas legais EN devem estar idênticas; landing deve responder
BASE="${1:-https://sonnar.live}"; MODE="${2:-compare}"; F="${TMPDIR:-/tmp}/sonnar-smoke.txt"
KEEP="/health /v1/health /auth /.well-known/assetlinks.json /.well-known/apple-app-site-association /flutter_bootstrap.js /terms/ /account-deletion/"
snap() { for p in $KEEP; do echo "$p $(curl -s -o /tmp/.sm -w '%{http_code}' "$BASE$p") $(md5sum < /tmp/.sm 2>/dev/null || md5 -q /tmp/.sm)"; done
  echo "POST /auth/login $(curl -s -X POST -o /dev/null -w '%{http_code}' "$BASE/auth/login")"; }
if [ "$MODE" = snapshot ]; then snap | tee "$F"; echo "salvo em $F"; exit 0; fi
FAIL=0
snap > "$F.new"
if [ -f "$F" ]; then diff "$F" "$F.new" >/dev/null && echo "OK  API/rotas EN iguais ao snapshot" || { echo "FALHA diferenças:"; diff "$F" "$F.new"; FAIL=1; }
else echo "AVISO sem snapshot anterior"; fi
chk() { c=$(curl -s -o /tmp/.sm -w '%{http_code}' "$BASE$1"); if [ "$c" = 200 ] && grep -qi "$2" /tmp/.sm; then echo "OK  $1"; else echo "FALHA $1 ($c)"; FAIL=1; fi; }
chk / "sonnar"; chk /privacidade/ "privacidade"; chk /termos/ "termos"; chk /excluir-conta/ "exclu"
[ "$(curl -s "$BASE/privacy-policy/" | md5sum 2>/dev/null | cut -c1-32)" = "$(curl -s "$BASE/privacidade/" | md5sum 2>/dev/null | cut -c1-32)" ] && echo "OK  /privacy-policy/ = landing" || echo "AVISO /privacy-policy/ difere de /privacidade/ (ou md5sum ausente)"
chk /privacy-policy/ "privacidade"; chk /img/og.png ""; chk /sitemap.xml "urlset"
chk /img/favicon.png "" ; chk /robots.txt "user-agent"
[ "$(curl -s -o /dev/null -w '%{http_code}' "$BASE/privacidade")" = 301 ] && echo "OK  redirect sem barra" || { echo "FALHA redirect"; FAIL=1; }
exit $FAIL
