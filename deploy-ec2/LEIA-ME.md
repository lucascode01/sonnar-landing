# Colocar a landing nova no sonnar.live (sem tocar na API)

A landing passa a responder em `/`, `/privacidade/`, `/termos/`, `/excluir-conta/`, `/ir/`. O DNS **não muda**. API, `/auth`, web app e `/terms/` e `/account-deletion/` ficam como hoje. `/privacy-policy/` (aberta pelo app 1.0.11) passa a mostrar a política da landing.

**Antes (qualquer máquina):** `sh smoke.sh https://sonnar.live snapshot`

1. No Mac (só depois da revisão do conteúdo): `deploy.sh` já roda `npm run build` e `sh deploy-ec2/deploy.sh ubuntu@IP_DA_EC2 chave.pem`. Isso só envia arquivos para `/var/www/sonnar-landing/releases/<data>`.
2. Na EC2, descubra o arquivo do site: `sudo grep -rl "sonnar.live" /etc/nginx/`
3. Aplique: `sudo sh /tmp/apply-nginx.sh <release> /etc/nginx/<arquivo>`. Ele faz backup, inclui o snippet, roda `nginx -t` e recarrega. Se der erro, desfaz sozinho.
4. Confira: `sh smoke.sh https://sonnar.live compare`. Tudo deve dar OK. Abra https://sonnar.live no celular e teste o login no app.

**Rollback (30 s):** na EC2, `sudo sh /tmp/rollback.sh`. Restaura o arquivo do site e remove o snippet. Para só voltar a uma landing anterior: `sudo ln -sfn /var/www/sonnar-landing/releases/<antiga> /var/www/sonnar-landing/current`.

Notas: o web app Flutter deixa de abrir em `/` (só a landing). Se `/img/` ou `/fonts/` já existirem no servidor, avise antes de aplicar. Para apontar `/terms/` e `/account-deletion/` à landing, descomente o final do snippet depois de conferir o texto.
