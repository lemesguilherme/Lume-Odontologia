// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite'; // já vem com o Astro; lê as variáveis de ambiente com tipos

// Domínio do site, usado no canonical, og:url, og:image e dados estruturados (precisam
// de URL absoluta). NÃO inventamos domínio: um canonical errado faz o Google descartar a
// página. Ordem:
//  1. SITE_URL, se definido (domínio próprio — definir nas variáveis da Vercel);
//  2. domínio de produção que a Vercel expõe automaticamente no build;
//  3. sem nenhum dos dois (ex.: build local), as tags absolutas não são geradas.
const env = loadEnv('production', '.', ''); // prefixo '' = todas as variáveis do ambiente
const vercel = env.VERCEL_PROJECT_PRODUCTION_URL;
const site = env.SITE_URL || (vercel ? `https://${vercel}` : undefined);

// https://astro.build/config
export default defineConfig({
  site,
  vite: {
    build: {
      // Scripts (menu e facade do mapa) viram arquivos .js próprios em vez de inline.
      // Motivo: a CSP do vercel.json usa script-src 'self' — script inline seria bloqueado.
      // Só afeta .js; demais assets seguem o padrão do Vite (undefined = padrão).
      assetsInlineLimit: (arquivo) => (arquivo.endsWith('.js') ? false : undefined),
    },
  },
});
