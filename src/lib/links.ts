// Endereços usados pela landing. Mude aqui e vale para o site todo.

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://arko-landing-page.vercel.app";

/** Painel web do profissional (ARKO-WEB). Fica no subdomínio app.; o domínio raiz é desta landing. */
export const PAINEL_URL = process.env.NEXT_PUBLIC_PAINEL_URL ?? "https://app.arkohealth.com.br";
export const PAINEL_CADASTRO_URL = `${PAINEL_URL}/cadastro`;
export const PAINEL_LOGIN_URL = `${PAINEL_URL}/`;
export const TERMOS_URL = `${PAINEL_URL}/termos`;
export const PRIVACIDADE_URL = `${PAINEL_URL}/privacidade`;

/** Lojas. Deixe vazio enquanto o app não estiver publicado: o botão vira "em breve". */
export const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=com.gymia.app";
export const APP_STORE_URL = "";

export const INSTAGRAM_URL = "https://www.instagram.com/arkohealth";
/** Contato oficial (Dossiê de Marca, p. 10). */
export const CONTATO_EMAIL = "contato@arkohealth.com.br";

/** Rotas internas da landing. */
export const ROTAS = {
  inicio: "/",
  profissionais: "/profissionais",
  app: "/app",
  planosPro: "/profissionais#planos",
  planosApp: "/app#planos",
  baixar: "/app#baixar",
} as const;
