# Lume Odontologia

Landing page estática de página única para a **Lume Odontologia**, uma clínica odontológica fictícia criada para fins de portfólio (todos os dados de contato, equipe, endereço, convênios e depoimentos são placeholders). O foco do projeto é entregar alta performance, acessibilidade verificada e conversão direta para agendamento via WhatsApp, sem dependências extras de UI ou backend.

![Astro](https://img.shields.io/badge/Astro-7.x-BC52EE?style=flat-square&logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Design%20Tokens-1572B6?style=flat-square&logo=css3&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-Deploy-000000?style=flat-square&logo=vercel&logoColor=white)

**Demo:** [lume-odontologia.vercel.app](https://lume-odontologia.vercel.app)

## Preview

<!-- Substituir por uma captura da página inteira quando desejar -->
![Preview da Lume Odontologia](public/og-lume.jpg)

## Arquitetura e Decisões Técnicas

* **Minimalismo e JavaScript sob demanda:** construído com Astro 7, TypeScript em modo `strict` e CSS puro organizado em design tokens (`src/styles/tokens.css`). Não usa frameworks de UI, Tailwind nem bibliotecas externas de ícones ou animações. Apenas dois componentes enviam JavaScript ao navegador: o menu mobile e detecção de scroll em `Header.astro` e o carregamento sob demanda do mapa em `Localizacao.astro`.
* **Acessibilidade:** paleta baseada em papéis semânticos com contrastes WCAG verificados, menu mobile com *focus trap*, controle de `aria-expanded` e fechamento pela tecla `Esc`, acordeão de FAQ 100% nativo usando `<details>` e `<summary>` (zero JS), alvos de toque mínimos de 44px, estados `:focus-visible` consistentes e suporte a `prefers-reduced-motion`.
* **Performance e Mídia:** imagens locais processadas em tempo de build via `<Picture>` de `astro:assets`, gerando versões em AVIF, WebP e fallback JPG em múltiplas larguras, com `aspect-ratio` reservado para evitar CLS e `fetchpriority="high"` na imagem principal do hero. As fontes variáveis `Fraunces` e `Inter` são servidas localmente (*self-hosted*) em `public/fonts/` com `<link rel="preload">` e `font-display: swap`.
* **Privacidade e Progressive Enhancement:** a seção `Localizacao.astro` implementa o padrão *facade* para o Google Maps. Nenhum script ou cookie de terceiros é carregado na abertura da página; o `<iframe>` só é montado quando o usuário clica em "Ver no mapa", e sem JavaScript o botão funciona normalmente como link externo para o Google Maps.
* **Segurança e SEO Técnico:** cabeçalhos HTTP configurados em `vercel.json` com `Content-Security-Policy` restrita (`script-src 'self'`, `frame-src https://www.google.com`, `frame-ancestors 'none'`), `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` e `Cross-Origin-Opener-Policy`. No `astro.config.mjs`, o `assetsInlineLimit` impede que scripts `.js` sejam injetados inline para manter compatibilidade total com a CSP sem `unsafe-inline`. O `Layout.astro` gera metadados Open Graph, Twitter Card e dados estruturados JSON-LD (`schema.org/Dentist`).

## Estrutura de Pastas

```text
.
├── public/
│   ├── fonts/               # Fontes variáveis self-hosted (Fraunces e Inter)
│   ├── apple-touch-icon.png
│   ├── favicon.ico
│   ├── favicon.svg          # Fonte única do selo usado no favicon, Header e Footer
│   ├── og-lume.jpg          # Imagem Open Graph (1200x630)
│   └── robots.txt
├── src/
│   ├── assets/img/          # Imagens locais otimizadas pelo astro:assets
│   ├── components/          # 13 seções da landing page + componente Selo
│   ├── config/              # Dados centralizados (contato.ts, equipe.ts, seo.ts)
│   ├── layouts/             # Layout base (head, SEO, JSON-LD, preloads)
│   ├── pages/               # Rota única (index.astro)
│   └── styles/              # tokens.css (paleta, escala fluida) e global.css
├── astro.config.mjs
├── tsconfig.json
└── vercel.json              # Headers de segurança e CSP
```

## Como Rodar Localmente

**Pré-requisito:** Node.js `>= 22.12.0` (definido em `package.json`).

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Gerar build de produção estático em dist/
npm run build

# Visualizar o build de produção localmente
npm run preview
```

## Customização e Variáveis de Ambiente

Os dados editáveis ficam isolados fora da marcação dos componentes:

* `src/config/contato.ts`: número e mensagem do WhatsApp, telefone, e-mail, horários, endereço e consulta do Google Maps.
* `src/config/equipe.ts`: nome, especialidade, CRO, descrição e responsável técnica exibida no rodapé e no JSON-LD.
* `src/config/seo.ts`: título, meta description, cidade para SEO local (`CIDADE_SEO`), textos Open Graph e schema `Dentist`.
* `src/assets/img/`: imagens da recepção (`hero-recepcao.png`) e da equipe (`equipe-marina.png`, `equipe-helena.png`), carregadas automaticamente por prefixo em `Equipe.astro`.

**Variáveis de ambiente (opcionais):**

* `SITE_URL`: URL canônica do domínio próprio (ex.: `https://seudominio.com.br`), usada para gerar `canonical`, `og:url`, `og:image` e `@id` do JSON-LD em `astro.config.mjs`.
* Quando `SITE_URL` não está definida, o build usa automaticamente `VERCEL_PROJECT_PRODUCTION_URL` na Vercel. Em build local sem nenhuma das duas, as tags que exigem URL absoluta são omitidas.

## Deploy

O projeto gera saída estática (`dist/`) e está configurado para deploy direto na Vercel. Ao publicar, o arquivo `vercel.json` aplica automaticamente a CSP e os demais cabeçalhos de segurança em todas as rotas. Para usar domínio customizado com tags canônicas apontando para ele, basta definir a variável `SITE_URL` nas configurações do projeto na Vercel.
