// Dados e constantes do site. Tudo que muda por ambiente vem de variáveis.
export const SITE_URL = (process.env.SITE_URL || "https://lucascode01.github.io/sonnar-landing").replace(/\/$/, "");
// ID do Pixel da Meta (site). Vazio = desligado: nenhum script de terceiro e nenhum banner.
export const PIXEL_ID = process.env.PIXEL_ID || "";

export const IOS_URL = "https://apps.apple.com/br/app/id6817808128";
export const ANDROID_PKG = "br.tec.rai.thirdparty.sonnar";
export const ANDROID_URL = `https://play.google.com/store/apps/details?id=${ANDROID_PKG}&hl=pt_BR`;

export const EMPRESA = {
  nome: "Luis Gustavo de Castro Oliveira",
  mei: "LUIS GUSTAVO DE CASTRO OLIVEIRA 72545968153",
  cnpj: "31.554.365/0001-91",
  endereco: "1 AV SHIGS 706, Bloco G, nº 67, Asa Sul, Brasília/DF, CEP 70350-757",
  email: "lgcolgcoster@gmail.com",
};
export const VIGENCIA_TERMOS = "1º de setembro de 2026";
export const ATUALIZACAO_PRIVACIDADE = "16 de dezembro de 2026";
