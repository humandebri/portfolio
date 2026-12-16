# hude — Engineering Portfolio

Astro 7 + TypeScript + Tailwind CSS v4 + Cloudflare Workers (Static Assets) で構築したエンジニアポートフォリオサイトです。

## Stack

- **Framework**: Astro 7 (Zero-JS static output, built-in JA/EN i18n)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Hosting**: Cloudflare Workers (Static Assets via `wrangler.jsonc`)
- **Runtime / Package Manager**: Bun

## Development

```sh
bun install
bun run dev
```

## Build & Deploy (Cloudflare Workers)

```sh
bun run build
bun run preview:cf   # Local Cloudflare Workers preview
bun run deploy       # Deploy to Cloudflare Workers
```

## Updating Content

プロフィール・制作物・スキル・外部リンクはすべて `src/data/portfolio.ts` で一元管理しています。
