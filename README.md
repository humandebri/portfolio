# hude — Engineering Portfolio

[![CI](https://github.com/humandebri/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/humandebri/portfolio/actions/workflows/ci.yml)

Live: **[https://portfolio.hude.workers.dev](https://portfolio.hude.workers.dev)** ([English](https://portfolio.hude.workers.dev/en/))

エンジニアポートフォリオサイトです。コンテンツ中心の静的サイトとして最小限のペイロードで高速配信するため、Astro 7 + Tailwind CSS v4 + Cloudflare Workers (Static Assets) で構築しています。

## Architecture & Design Decisions

- **Static-first on Edge**: SSR ランタイムを持たず、Astro 7 で静的 HTML を事前生成し Cloudflare Workers Static Assets（`wrangler.jsonc`）から直接配信（クライアント JS バンドル 0KB、テーマ切替・Scroll Spy のみ極小インラインスクリプト）。
- **Bilingual & SEO**: Astro 標準 i18n による日英静的ルーティング（`/`・`/en/`）、技術解説ページ（`/work/[slug]/`）、`canonical` / `hreflang`、`@astrojs/sitemap`、Schema.org `Person` JSON-LD、OGP 画像を完備。
- **Anti-Slop Minimalism**: 過度な装飾・グラデーション・汎用カードグリッドを避け、`IBM Plex Sans JP` + `IBM Plex Mono` と 1px 罫線による仕様書調のレイアウトを採用。`@media print` による PDF / 印刷出力にも対応。
- **Single Source of Truth**: 経歴・制作物・技術解説はすべて型定義付きの [`src/data/portfolio.ts`](src/data/portfolio.ts) で一元管理。

## Commands

```sh
bun install
bun run dev          # Local dev server
bun x tsc --noEmit   # Type check
bun run build        # Static build to ./dist
bun run preview:cf   # Local Cloudflare Workers preview
bun run deploy       # Build & deploy to Cloudflare Workers
```
