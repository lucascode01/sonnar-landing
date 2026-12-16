# Sonnar — landing e páginas legais

Site estático (sem framework, sem scripts de terceiros). Hospedagem: GitHub Pages (grátis), pasta `docs/`.

- `npm run build` gera `docs/` (rotas: `/`, `/privacidade/`, `/termos/`, `/excluir-conta/`, `/ir/` smart link).
- `SITE_URL=https://dominio.com.br npm run build` troca canonical, OG, sitemap e QR (domínio próprio: adicionar `docs/CNAME` e configurar DNS).
- `PIXEL_ID=123... npm run build` liga o Pixel da Meta **com banner de consentimento** (só carrega após "Aceitar"). Sem PIXEL_ID: nada de terceiros, sem banner.
- Smart link para anúncios: `/ir/?utm_source=meta&utm_campaign=...` (iOS → App Store; Android → Play com `referrer`).
- Lighthouse: `node tools/lh.mjs http://localhost:8123`; prints: `node tools/shots.mjs`.
