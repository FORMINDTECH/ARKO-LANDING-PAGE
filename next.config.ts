import type { NextConfig } from "next";

/**
 * O painel (ARKO-WEB) morava em arkohealth.com.br e foi para app.arkohealth.com.br.
 * Links antigos (e-mails, favoritos, app mobile, retorno do Stripe) caem aqui na landing
 * e são mandados para o mesmo caminho no painel. A query string vai junto.
 * Temporário (307) de propósito: se alguma dessas páginas vier para a landing depois,
 * o navegador não fica preso a um redirecionamento guardado em cache.
 */
const PAINEL_URL = process.env.NEXT_PUBLIC_PAINEL_URL ?? "https://app.arkohealth.com.br";

const ROTAS_DO_PAINEL = [
  "/cadastro",
  "/termos",
  "/privacidade",
  "/excluir-conta",
  "/post/:path*",
  "/planos/:path*",
  "/profissional/:path*",
];

const nextConfig: NextConfig = {
  images: {
    // 90 é usado nas capturas do app e do painel (texto pequeno precisa de nitidez)
    qualities: [75, 90],
  },
  async redirects() {
    return ROTAS_DO_PAINEL.map((source) => ({
      source,
      destination: `${PAINEL_URL}${source}`,
      permanent: false,
    }));
  },
};

export default nextConfig;
