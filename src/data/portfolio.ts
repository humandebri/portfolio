export type Locale = 'ja' | 'en';

export type ProjectCategory = 'web' | 'systems' | 'ai';

export interface ProjectLink {
  label: Record<Locale, string>;
  href: string;
  primary?: boolean;
  internal?: boolean;
}

export interface Project {
  id: string;
  name: string;
  year: string;
  status: Record<Locale, string>;
  scope: Record<Locale, string>;
  category: ProjectCategory;
  featured: boolean;
  summary: Record<Locale, string>;
  details: Record<Locale, string[]>;
  stack: string[];
  links: ProjectLink[];
  image?: {
    src: string;
    alt: Record<Locale, string>;
    caption: Record<Locale, string>;
  };
}

export interface ExperienceItem {
  phase: string;
  role: Record<Locale, string>;
  summary: Record<Locale, string>;
  bullets: Record<Locale, string[]>;
  stack: string[];
}

export interface StackRow {
  label: Record<Locale, string>;
  items: string[];
}

export interface CaseStudySection {
  heading: Record<Locale, string>;
  paragraphs?: Record<Locale, string[]>;
  bullets?: Record<Locale, string[]>;
}

export interface CaseStudy {
  slug: string;
  projectId: string;
  title: string;
  subtitle: Record<Locale, string>;
  meta: {
    label: Record<Locale, string>;
    value: Record<Locale, string>;
  }[];
  sections: CaseStudySection[];
  links: ProjectLink[];
}

export const profile = {
  handle: 'hude',
  githubUsername: 'humandebri',
  githubUrl: 'https://github.com/humandebri',
  cratesIoUrl: 'https://crates.io/crates/ic-sqlite-vfs',
  email: 'qwertyuiop123456@gmail.com',
  location: {
    ja: 'Japan',
    en: 'Japan',
  },
  role: {
    ja: 'Web Backend / Full-Stack Engineer',
    en: 'Web Backend / Full-Stack Engineer',
  },
  status: {
    ja: 'Web バックエンド・フルスタック職で就職活動中',
    en: 'Open to Web Backend / Full-Stack Roles',
  },
  lead: {
    ja: '建築の構造設計・実施設計からソフトウェア開発へ転身。Web 開発と AI メモリ開発企業での実務を経て、TypeScript によるプロダクト開発と Rust による永続化・データ処理基盤の設計を得意としています。',
    en: 'Moved from architectural structural & execution design into software engineering. Experienced in TypeScript/React web development and AI memory systems (RAG, wiki-style databases), with a focus on full-stack web products and Rust storage/data infrastructure.',
  },
  targetRole: {
    ja: 'Web バックエンド・フルスタックエンジニアを志望しています。TypeScript でのプロダクト開発に加え、データパイプライン、永続化基盤、AI ワークフロー周りの設計・実装で貢献できるチームを探しています。',
    en: 'Looking for Web Backend or Full-Stack Engineering teams where I can contribute across TypeScript product development, data/storage infrastructure, and practical AI tooling.',
  },
  socialLinks: [
    {
      label: 'Email',
      href: 'mailto:qwertyuiop123456@gmail.com',
      note: 'qwertyuiop123456@gmail.com',
      external: false,
    },
    {
      label: 'GitHub',
      href: 'https://github.com/humandebri',
      note: 'github.com/humandebri',
      external: true,
    },
    {
      label: 'crates.io',
      href: 'https://crates.io/crates/ic-sqlite-vfs',
      note: 'crates.io/crates/ic-sqlite-vfs',
      external: true,
    },
  ],
} as const;

export const experiences: ExperienceItem[] = [
  {
    phase: '03',
    role: {
      ja: 'AI メモリ開発企業 — RAG / Wiki 型 DB / AI エコシステム開発',
      en: 'AI Memory Startup — RAG, Wiki-Style DB & AI Ecosystem',
    },
    summary: {
      ja: 'AI メモリ基盤を開発する企業にて、RAG の実装および従来のベクトル DB とは異なる Wiki 型データベースの設計・構築に従事。',
      en: 'Built RAG pipelines and a non-vector, wiki-style knowledge database at an AI memory company, alongside AI ecosystem integrations.',
    },
    bullets: {
      ja: [
        'RAG 検索・コンテキスト取得パイプラインの開発と、構造化知識を扱う Wiki 型データベースの構築',
        'ChatGPT プラグインや現在の AI エージェント / エコシステム周辺の連携基盤を整備',
      ],
      en: [
        'Developed RAG retrieval workflows and a structured wiki-style database as an alternative to pure vector storage',
        'Built ChatGPT plugins and integration tooling for the broader AI agent ecosystem',
      ],
    },
    stack: ['TypeScript', 'Rust', 'Python', 'RAG', 'AI Ecosystem'],
  },
  {
    phase: '02',
    role: {
      ja: 'Web 開発（受託・チーム協働） — フロントエンド / DB 設計',
      en: 'Web Development — Frontend & Database Design',
    },
    summary: {
      ja: '知人からの紹介をきっかけに Web 開発へ本格参入。TypeScript / React による Web サイト制作とデータベース設計を担当。',
      en: 'Transitioned into commercial web development via referral, building TypeScript/React web applications and relational database schemas.',
    },
    bullets: {
      ja: [
        'TypeScript・React を用いた Web サイトおよびアプリケーションの設計・実装',
        '要件に合わせたデータベース設計とバックエンド連携を担当',
      ],
      en: [
        'Implemented production websites and web applications using TypeScript and React',
        'Designed database schemas and backend data flows from client requirements',
      ],
    },
    stack: ['TypeScript', 'React', 'SQL', 'Database Design'],
  },
  {
    phase: '01',
    role: {
      ja: '建築設計 — 構造設計（型式認定）・実施設計（住宅 / 施設）',
      en: 'Architectural Engineering — Structural Certification & Execution Design',
    },
    summary: {
      ja: '構造設計と型式認定取得のための実験・計測・解析・申請文書作成を経験後、住宅・施設の実施設計（設備統合・現場調整）を担当。',
      en: 'Started in structural design and type-certification testing/analysis, then moved to execution design for residential and care facilities.',
    },
    bullets: {
      ja: [
        '型式認定の取得に向けた構造実験・データ計測・Python によるデータ解析および申請ドキュメント作成',
        '住宅設計からアパート・高齢者施設などの施設設計へ異動し、設備図面を含む統合・修正や現場打ち合わせを実施',
      ],
      en: [
        'Conducted structural certification experiments, data measurement, Python analysis, and regulatory documentation',
        'Handled execution design for housing, apartments, and senior facilities—integrating MEP drawings and coordinating on-site',
      ],
    },
    stack: ['Structural Design', 'Python (Data Analysis)', 'Jw_cad', 'Documentation'],
  },
];

export const uiText: Record<
  Locale,
  {
    metaTitle: string;
    metaDescription: string;
    nav: {
      work: string;
      experience: string;
      stack: string;
      contact: string;
    };
    aria: {
      primaryNav: string;
      mobileNav: string;
      switchLanguage: string;
      toggleTheme: string;
      filterGroup: string;
      filterResultTemplate: string;
    };
    sections: {
      work: string;
      archive: string;
      experience: string;
      stack: string;
      contact: string;
    };
    filters: {
      all: string;
      web: string;
      systems: string;
      ai: string;
    };
    actions: {
      copyEmail: string;
      copiedEmail: string;
      sendEmail: string;
      backToHome: string;
    };
  }
> = {
  ja: {
    metaTitle: 'hude — Web Backend / Full-Stack Engineer',
    metaDescription:
      '建築設計から転身し、Web開発・AIメモリ開発の実務を経て TypeScript / Rust / Python で開発するエンジニア hude のポートフォリオ。',
    nav: {
      work: 'Work',
      experience: 'Career',
      stack: 'Stack',
      contact: 'Contact',
    },
    aria: {
      primaryNav: 'メインナビゲーション',
      mobileNav: 'セクション移動',
      switchLanguage: '英語ページへ切り替え',
      toggleTheme: '配色の切り替え',
      filterGroup: 'カテゴリで制作物を絞り込む',
      filterResultTemplate: '{count} 件表示',
    },
    sections: {
      work: 'Selected Work',
      archive: 'Other Repositories',
      experience: 'Background & Career',
      stack: 'Technical Stack',
      contact: 'Contact',
    },
    filters: {
      all: 'All',
      web: 'Web Product',
      systems: 'Systems / Runtime',
      ai: 'AI / Verify',
    },
    actions: {
      copyEmail: 'Copy',
      copiedEmail: 'Copied',
      sendEmail: 'Send Email',
      backToHome: '← 一覧へ戻る',
    },
  },
  en: {
    metaTitle: 'hude — Web Backend / Full-Stack Engineer',
    metaDescription:
      'Portfolio of hude — software engineer with a background in architectural engineering, commercial web dev, and AI memory systems.',
    nav: {
      work: 'Work',
      experience: 'Career',
      stack: 'Stack',
      contact: 'Contact',
    },
    aria: {
      primaryNav: 'Primary navigation',
      mobileNav: 'Section navigation',
      switchLanguage: 'Switch to Japanese page',
      toggleTheme: 'Toggle color theme',
      filterGroup: 'Filter projects by category',
      filterResultTemplate: 'Showing {count}',
    },
    sections: {
      work: 'Selected Work',
      archive: 'Other Repositories',
      experience: 'Background & Career',
      stack: 'Technical Stack',
      contact: 'Contact',
    },
    filters: {
      all: 'All',
      web: 'Web Product',
      systems: 'Systems / Runtime',
      ai: 'AI / Verify',
    },
    actions: {
      copyEmail: 'Copy',
      copiedEmail: 'Copied',
      sendEmail: 'Send Email',
      backToHome: '← Back to Index',
    },
  },
};

export const projects: Project[] = [
  {
    id: 'route-bus',
    name: 'バスの旅帖 (route-bus)',
    year: '2026',
    status: { ja: '公開中', en: 'Live' },
    scope: { ja: 'Web Product / Data Pipeline', en: 'Web Product / Data Pipeline' },
    category: 'web',
    featured: true,
    summary: {
      ja: '路線バスから停留所周辺の観光地を探す地図アプリ。自治体ごとに形式が異なる GTFS・観光データの名寄せと品質フィルタを Python で組み、Cloudflare Workers / D1 / R2 で配信しています。',
      en: 'Sightseeing bus route map app. Combines a Python ingestion & quality-filtering pipeline for heterogeneous GTFS/municipal data with a TanStack Start + MapLibre frontend on Cloudflare.',
    },
    details: {
      ja: [
        '距離 600m 内にあるだけの候補や期限切れ GTFS を機械的に除外し、公式アクセス情報・名称照合を掲載根拠に制限（661系統・2,259地点・12,434関連）',
        '収集データ（build/collected）を直接 D1 へ投入せず、検証済みの公開スナップショットと分離。主屋・蔵・門などの細分化データを施設単位に統合',
        '制約：全国の完全網羅・リアルタイム運行・徒歩経路案内は未対応（徒歩時間は直線距離÷70m/分の目安）',
      ],
      en: [
        'Filters out proximity-only matches (600m) and expired GTFS feeds, requiring official transit/name evidence across 661 routes and 2,259 spots',
        'Separates raw collected data from validated published snapshots before loading into D1/R2 and generating Tippecanoe vector tiles',
        'Current scope limits: no realtime bus tracking, turn-by-turn walking routes, or full nationwide coverage',
      ],
    },
    stack: ['TypeScript', 'TanStack Start', 'React', 'MapLibre', 'Cloudflare Workers', 'D1 / R2', 'Python'],
    links: [
      {
        label: { ja: '技術解説を読む', en: 'Case Study' },
        href: '/work/route-bus/',
        primary: true,
        internal: true,
      },
      {
        label: { ja: 'Live Demo', en: 'Live Demo' },
        href: 'https://route-bus.dreamvault.workers.dev',
      },
      {
        label: { ja: 'GitHub', en: 'GitHub' },
        href: 'https://github.com/humandebri/route-bus',
      },
    ],
  },
  {
    id: 'ic-sqlite-vfs',
    name: 'ic-sqlite-vfs',
    year: '2026',
    status: { ja: 'crates.io v2.3.0 保守中', en: 'Maintained (v2.3.0)' },
    scope: { ja: 'Storage / Rust OSS', en: 'Storage / Rust OSS' },
    category: 'systems',
    featured: true,
    summary: {
      ja: 'POSIX や WASI ファイル層を使わず、SQLite の論理ページを Wasm の永続仮想メモリへ直接読み書きする Rust 製 sqlite3_vfs。crates.io に公開し、2.x 系の互換契約を維持しています。',
      en: 'Custom Rust sqlite3_vfs that maps SQLite pages directly onto persistent Wasm virtual memory without POSIX/WASI filesystems. Published on crates.io with an active 2.x stability contract.',
    },
    details: {
      ja: [
        'v2.0 で従来の分割ページマップ（v6）からインプレース配置（v8）へ刷新し、ページテーブル読み取りキャッシュを廃止して構造を単純化',
        'public API 表面をスナップショット（PUBLIC_API_2_0.snapshot）と CI スクリプトで機械検査し、破壊的変更を防止',
        '制約：v6 からの直接アップグレードは非対応（要エクスポート/再インポート）。MemoryId の確保・永続管理は呼び出し側の責務',
      ],
      en: [
        'Redesigned storage layout in v2.0 from segmented page-maps (v6) to in-place layout (v8), removing the page-table read cache',
        'Tracks all public Rust API items via PUBLIC_API_2_0.snapshot and automated CI checks under a strict 2.x semver contract',
        'Trade-offs: no direct in-place v6→v8 upgrade path; callers own MemoryId allocation across upgrades',
      ],
    },
    stack: ['Rust', 'SQLite C API', 'Wasm', 'crates.io'],
    links: [
      {
        label: { ja: '技術解説を読む', en: 'Case Study' },
        href: '/work/ic-sqlite-vfs/',
        primary: true,
        internal: true,
      },
      {
        label: { ja: 'crates.io', en: 'crates.io' },
        href: 'https://crates.io/crates/ic-sqlite-vfs',
      },
      {
        label: { ja: 'GitHub', en: 'GitHub' },
        href: 'https://github.com/humandebri/ic-sqlite-vfs',
      },
    ],
  },
  {
    id: 'cad',
    name: 'CAD',
    year: '2026',
    status: { ja: 'Schema 0.3 開発中', en: 'Active (Schema 0.3)' },
    scope: { ja: 'Domain Tooling / Rust', en: 'Domain Tooling / Rust' },
    category: 'systems',
    featured: true,
    summary: {
      ja: '建築の実施設計で図面修正や設備統合の差分管理に苦労した経験から作った、Jw_cad 風の Git-native 2D 製図ツール。バイナリではなく NDJSON / TOML を正本とし、人間と AI の双方が安全に編集・Git レビューできます。',
      en: 'Git-native 2D architectural drafting tool born from real execution-design pain with binary CAD diffs. Uses schema-validated NDJSON/TOML as source of truth for both humans and coding agents.',
    },
    details: {
      ja: [
        'ADR で責務を明確化：アプリ内 LLM やクラウド同期は持たず、共有・復元は Git に委譲。BIM/3D ではなく Jw_cad 文化の 2D 幾何プリミティブに限定',
        'トランザクション編集（Undo/Redo・レイヤー権限・fillet / chamfer / stretch）と JWW 境界入出力、スタイル付き PDF / SVG 出力を実装',
      ],
      en: [
        'Strict ADR boundaries: no embedded LLM or cloud sync (delegated to Git); focused on Jw_cad-style 2D primitives rather than BIM/3D',
        'Transactional geometry editor (Undo/Redo, snapping, fillet/chamfer/stretch), JWW boundary import/export, and styled PDF/SVG output',
      ],
    },
    stack: ['Rust', 'NDJSON / TOML', 'SVG / PDF', 'JWW'],
    links: [
      {
        label: { ja: 'GitHub', en: 'GitHub' },
        href: 'https://github.com/humandebri/CAD',
        primary: true,
      },
    ],
    image: {
      src: '/images/cad-preview.png',
      alt: {
        ja: 'CAD ツールで生成した 2D 建築図面の SVG/PDF 出力プレビュー',
        en: '2D architectural drawing SVG/PDF output generated by the CAD tool',
      },
      caption: {
        ja: '実際の出力例：NDJSON/TOML 正本からレンダリングした 2D 建築図面（SVG / PDF）',
        en: 'Actual output: 2D architectural drawing rendered from NDJSON/TOML source (SVG / PDF)',
      },
    },
  },
  {
    id: 'ic-cell',
    name: 'ic-cell',
    year: '2026',
    status: { ja: 'プロトタイプ', en: 'Prototype' },
    scope: { ja: 'Stateful Edge Runtime', en: 'Stateful Edge Runtime' },
    category: 'systems',
    featured: true,
    summary: {
      ja: '自作クレート ic-sqlite-vfs を実戦利用するために構築した、セルフホスト型 Durable Objects ランタイム。オフチェーン実行環境（celld）と分散永続ストレージを組み合わせています。',
      en: 'Self-hosted Durable Objects runtime built to put ic-sqlite-vfs to work—pairing off-chain cell execution (celld) with consensus-backed SQLite persistence.',
    },
    details: {
      ja: [
        'celld（Single-writer / SQLite）と ic-sqlite-vfs（直列 update / ページ永続化）の共通構造に着目し、計算層と永続層を分離',
        'ic-sqlite-vfs のインターフェース設計を別システムから利用することで、抽象化の妥当性を検証',
      ],
      en: [
        'Aligns celld single-writer execution with ic-sqlite-vfs page persistence to decouple compute location from state durability',
        'Serves as a real consumer validating ic-sqlite-vfs public API ergonomics',
      ],
    },
    stack: ['Rust', 'SQLite', 'Durable Objects', 'Wasm'],
    links: [
      {
        label: { ja: 'GitHub', en: 'GitHub' },
        href: 'https://github.com/humandebri/ic-cell',
        primary: true,
      },
    ],
  },
  {
    id: 'ic-hono',
    name: 'ic-hono',
    year: '2026',
    status: { ja: 'v1 preview (0.2.0)', en: 'v1 preview (0.2.0)' },
    scope: { ja: 'Edge Runtime Kernel', en: 'Edge Runtime Kernel' },
    category: 'systems',
    featured: true,
    summary: {
      ja: 'QuickJS と Rust/Wasm で Hono の app.fetch() を動かす Worker 互換ランタイムカーネル。サポート範囲と非対応 API を仕様として切り分けて実装しています。',
      en: 'QuickJS + Rust/Wasm runtime kernel for running bundled Hono apps with an explicitly scoped Fetch/Crypto/Cache Web Standards subset.',
    },
    details: {
      ja: [
        'Request / Response / Headers / URL / crypto.subtle（SHA-256・HMAC）/ Cache API サブセットを 4 クレート構成で実装',
        '非対応範囲を明示：Streams、DOM API、Node.js コアモジュール、Cloudflare Workers 完全互換は v1 preview 対象外',
      ],
      en: [
        'Modularized into 4 crates implementing Fetch, Web Crypto (SHA-256/HMAC), Cache subset, and durable bundle rollback',
        'Explicitly scoped: Streams, DOM APIs, and Node.js core modules are out of scope for v1 preview',
      ],
    },
    stack: ['Rust', 'TypeScript', 'Hono', 'QuickJS', 'Wasm'],
    links: [
      {
        label: { ja: 'GitHub', en: 'GitHub' },
        href: 'https://github.com/humandebri/ic-hono',
        primary: true,
      },
    ],
  },
  {
    id: 'formal-verify',
    name: 'formal-verify',
    year: '2026',
    status: { ja: 'v0.6.0 / CI 運用中', en: 'v0.6.0 / CI' },
    scope: { ja: 'AI Agent Tooling / Formal Methods', en: 'AI Agent Tooling / Formal Methods' },
    category: 'ai',
    featured: true,
    summary: {
      ja: 'AI コーディングエージェントが生成した設計やコードの正当性を、Z3 / cvc5・Quint・Verus・Kani・Lean 4 で反例駆動検証するための Python オーケストレーター。',
      en: 'Zero-dependency Python orchestrator letting coding agents run Z3/cvc5, Quint, Verus, Kani, and Lean 4 in a counterexample-driven loop.',
    },
    details: {
      ja: [
        '外部 Python 依存ゼロ。全実行の入力・ログの SHA256 とツールバージョンを構造化 JSON エビデンスとして保存',
        '終了コード 0 を「ツールが失敗を報告しなかった（clean）」と定義し、証明成功と混同しない設計。Lean の sorry / 未信頼公理も検出',
      ],
      en: [
        'Zero external Python dependencies; saves structured JSON evidence with SHA256 hashes and tool versions for every run',
        'Carefully distinguishes clean exit from full proof and rejects Lean sorry or untrusted axioms in CI',
      ],
    },
    stack: ['Python', 'Z3 / cvc5', 'Quint', 'Verus', 'Kani', 'Lean 4'],
    links: [
      {
        label: { ja: 'GitHub', en: 'GitHub' },
        href: 'https://github.com/humandebri/formal-verify',
        primary: true,
      },
    ],
  },
  {
    id: 'ic-imajev',
    name: 'ic-imajev',
    year: '2026',
    status: { ja: '実験公開中', en: 'Experimental' },
    scope: { ja: 'Quantized Inference', en: 'Quantized Inference' },
    category: 'ai',
    featured: false,
    summary: {
      ja: 'INT8 量子化 4B 意思決定モデル（Qwen3.5-4B + LoRA）の Rust/Wasm 推論ランタイムと React Web Worker プレイグラウンド。',
      en: 'Rust/Wasm inference runtime for an INT8-quantized 4B text decision model with Python client and React Web Worker playground.',
    },
    details: { ja: [], en: [] },
    stack: ['Rust', 'Wasm', 'Python', 'React'],
    links: [
      {
        label: { ja: 'Playground', en: 'Playground' },
        href: 'https://imajev.kinic.xyz',
        primary: true,
      },
      {
        label: { ja: 'GitHub', en: 'GitHub' },
        href: 'https://github.com/humandebri/ic-imajev',
      },
    ],
  },
  {
    id: 'ic-embeddings',
    name: 'ic-embeddings',
    year: '2026',
    status: { ja: '公開中', en: 'Published' },
    scope: { ja: 'Text Embeddings', en: 'Text Embeddings' },
    category: 'ai',
    featured: false,
    summary: {
      ja: '384次元の多言語テキスト埋め込みベクトルを Rust/Wasm 上でサーバーレス推論するエンジン。',
      en: 'Serverless 384-dimensional multilingual text embedding engine in Rust/Wasm.',
    },
    details: { ja: [], en: [] },
    stack: ['Rust', 'Wasm', 'NLP'],
    links: [
      {
        label: { ja: 'GitHub', en: 'GitHub' },
        href: 'https://github.com/humandebri/ic-embeddings',
      },
    ],
  },
  {
    id: 'ic-native-client',
    name: 'ICNativeClient',
    year: '2026',
    status: { ja: 'OSS (★2)', en: 'OSS (★2)' },
    scope: { ja: 'Swift Package', en: 'Swift Package' },
    category: 'systems',
    featured: false,
    summary: {
      ja: 'iOS / macOS ネイティブアプリから分散 Wasm サービスを呼び出すための Swift Package。',
      en: 'Swift Package for calling distributed Wasm services natively from iOS and macOS apps.',
    },
    details: { ja: [], en: [] },
    stack: ['Swift', 'iOS / macOS', 'SPM'],
    links: [
      {
        label: { ja: 'GitHub', en: 'GitHub' },
        href: 'https://github.com/humandebri/ICNativeClient',
      },
    ],
  },
];

export const caseStudies: Record<string, CaseStudy> = {
  'route-bus': {
    slug: 'route-bus',
    projectId: 'route-bus',
    title: 'バスの旅帖 (route-bus)',
    subtitle: {
      ja: '全国観光路線バスマップ — データ品質設計と Cloudflare エッジ配信',
      en: 'Nationwide Sightseeing Bus Map — Data Quality Pipeline & Edge Delivery',
    },
    meta: [
      { label: { ja: 'Role', en: 'Role' }, value: { ja: '設計・データ基盤・フロント/バックエンド一貫実装', en: 'Solo End-to-End (Data Pipeline, Backend, UI)' } },
      { label: { ja: 'Scale', en: 'Scale' }, value: { ja: '661 系統 / 2,259 地点 / 12,434 関連', en: '661 routes / 2,259 spots / 12,434 links' } },
      { label: { ja: 'Stack', en: 'Stack' }, value: { ja: 'TanStack Start, React, TypeScript, MapLibre, Workers / D1 / R2, Python', en: 'TanStack Start, React, TypeScript, MapLibre, Workers / D1 / R2, Python' } },
      { label: { ja: 'Status', en: 'Status' }, value: { ja: '初回公開中（2026-09-27〜）', en: 'Live since 2026-09-27' } },
    ],
    sections: [
      {
        heading: { ja: '01 / 解きたかった課題', en: '01 / Problem' },
        paragraphs: {
          ja: [
            '車なしで地方を観光するとき、「どの路線バスに乗れば、どの停留所周辺にどんな見どころがあるか」を横断して調べるのが難しく、自治体の PDF や点在する GTFS を行き来する必要がありました。',
            '路線を起点に停留所と周辺観光地を地図上で直感的に辿れる Web アプリを作るため、データ収集から地図配信までを設計しました。',
          ],
          en: [
            'Exploring regional Japan by local bus requires cross-referencing scattered municipal PDFs and GTFS feeds to see which stops actually connect to worthwhile spots.',
            'I built a map-first web app centered on bus routes rather than point-to-point transit search.',
          ],
        },
      },
      {
        heading: { ja: '02 / データ品質で苦労した点と判断', en: '02 / Data Pipeline Decisions & Trade-offs' },
        bullets: {
          ja: [
            '単純な距離ベース結合の失敗：当初、停留所から半径 600m 以内のスポットを機械的に紐づけると、実際には関係ない施設やノイズが大量に混入しました。そのため距離のみの候補と期限切れ/開始前 GTFS を除外し、公式の乗車・車窓選定、停留所名照合、公式バスアクセス情報を掲載根拠に絞りました。',
            '粒度バラつきの統合：文化財データなどでは同じ敷地の主屋・蔵・門・塀が別地点として登録されるため、出典と位置を確認して施設単位に統合しています。',
            '本番データ保護の分離設計：収集候補（build/collected）を直接 D1 へ入れず、検証済みの公開候補（build/published）と分離。ローカルプレビュー用の .wrangler/organized-preview/v3 を本番・既定状態と切り離し、何度でも安全に再投入できるようにしました。',
          ],
          en: [
            'Rejected naive 600m radius matching: pure proximity produced too many irrelevant spots. Restricted inclusion to official route guides, stop-name matching, and official bus-access references while filtering expired/future GTFS feeds.',
            'Entity consolidation: merged fragmented heritage records (main house, gate, wall, storehouse) into single visitable facilities using source and coordinate verification.',
            'Safe staging boundary: never loads raw collected candidates directly into D1; separates published snapshots and uses a dedicated local wrangler state directory for idempotent reloads.',
          ],
        },
      },
      {
        heading: { ja: '03 / アーキテクチャとライセンス管理', en: '03 / Architecture & Licensing' },
        bullets: {
          ja: [
            'Python + Tippecanoe でベクタータイルとブラウザ配信用スナップショットを生成し、Cloudflare R2 / D1 + Workers（TanStack Start）で配信。',
            '元データ・収集記録・公開候補のディレクトリ責務を明確化し、自治体・GTFS・写真ごとの個別利用条件を保持したまま統合データを ODbL として整理。',
          ],
          en: [
            'Generates vector tiles via Python + Tippecanoe and serves them with TanStack Start + MapLibre on Cloudflare Workers, D1, and R2.',
            'Preserves per-source municipal/GTFS/photo licensing terms alongside derived ODbL dataset links.',
          ],
        },
      },
      {
        heading: { ja: '04 / 現在の制約と今後の課題', en: '04 / Known Limitations' },
        bullets: {
          ja: [
            '全国の完全網羅、徒歩ルートの経路検索、リアルタイム運行情報、乗換検索は未対応（徒歩時間は直線距離÷70m/分の目安）。',
            '線形未取得の 17 系統は検索と公式案内リンクのみの対応。',
            '2026-10-02 に整理した 661 系統・2,259 地点のデータセットの本番移行が次の作業項目。',
          ],
          en: [
            'Does not cover real-time arrivals, turn-by-turn walking routes, or multi-leg transfers (walking time is estimated from straight-line distance at 70m/min).',
            '17 routes lacking polyline geometry fall back to search and official links.',
            'Next step: migrating the latest curated 661-route snapshot to the live production deployment.',
          ],
        },
      },
    ],
    links: [
      { label: { ja: 'Live Demo', en: 'Live Demo' }, href: 'https://route-bus.dreamvault.workers.dev', primary: true },
      { label: { ja: 'GitHub', en: 'GitHub' }, href: 'https://github.com/humandebri/route-bus' },
    ],
  },
  'ic-sqlite-vfs': {
    slug: 'ic-sqlite-vfs',
    projectId: 'ic-sqlite-vfs',
    title: 'ic-sqlite-vfs',
    subtitle: {
      ja: 'Wasm 永続仮想メモリ向けカスタム SQLite VFS の設計と 2.x 互換保守',
      en: 'Designing a Custom SQLite VFS in Rust for Persistent Wasm Memory',
    },
    meta: [
      { label: { ja: 'Role', en: 'Role' }, value: { ja: '設計・実装・リリース保守（OSS）', en: 'Author & Maintainer (OSS)' } },
      { label: { ja: 'Release', en: 'Release' }, value: { ja: 'crates.io v2.3.0 / 2.x 互換契約', en: 'crates.io v2.3.0 / 2.x Stability Contract' } },
      { label: { ja: 'Stack', en: 'Stack' }, value: { ja: 'Rust, SQLite C API (sqlite3_vfs), WebAssembly', en: 'Rust, SQLite C API (sqlite3_vfs), WebAssembly' } },
      { label: { ja: 'Used In', en: 'Used In' }, value: { ja: 'ic-cell (Durable Objects ランタイム)', en: 'ic-cell (Durable Objects runtime)' } },
    ],
    sections: [
      {
        heading: { ja: '01 / 解きたかった課題', en: '01 / Problem' },
        paragraphs: {
          ja: [
            'Wasm コンテナ（Internet Computer Canister）上で SQLite を使う際、POSIX ファイルシステムをエミュレートするレイヤー（WASI / stable-fs / wasi2ic）を挟むと依存が重くなり、アップグレード時の永続性やページ管理の見通しが悪くなります。',
            'そこで POSIX ファイル層を一切使わず、SQLite の pager からカスタム sqlite3_vfs 経由で永続仮想メモリ（VirtualMemory）の固定オフセットへ直接読み書きするクレートを Rust で実装しました。',
          ],
          en: [
            'Running SQLite inside persistent Wasm canisters via POSIX/WASI filesystem emulation adds layers of indirection and dependency complexity.',
            'I wrote a Rust sqlite3_vfs that connects SQLite’s pager directly to fixed offsets in persistent virtual memory without POSIX, WASI files, or stable-fs.',
          ],
        },
      },
      {
        heading: { ja: '02 / v2.0 での設計刷新（失敗・見直しから学んだこと）', en: '02 / v2.0 Architecture Overhaul' },
        bullets: {
          ja: [
            '分割ページマップ（v6）の複雑さを捨て、インプレース配置（v8）へ刷新：v1 系で使っていた分割ページマップ方式はキャッシュ整合性や管理テーブルの複雑さを招いたため、v2.0 で db_base_offset 直後に SQLite イメージを連続配置する v8 レイアウトへ切り替え、ページテーブル読み取りキャッシュ（invalidate_read_cache）ごと廃止しました。',
            '依存の最小化：最小限の MemoryManager 互換フォークをクレートに同梱することで、利用側が ic-stable-structures に直接依存せずに SQLite 永続化を導入できるようにしました。',
          ],
          en: [
            'Replaced segmented page-maps (v6) with an in-place layout (v8): the older segmented mapping required a page-table read cache and extra indirection. v2.0 stores the SQLite image contiguously after db_base_offset and deletes the read cache entirely.',
            'Reduced consumer coupling by shipping a minimal MemoryManager-compatible layer so callers do not need a direct ic-stable-structures dependency.',
          ],
        },
      },
      {
        heading: { ja: '03 / 品質保証と 2.x API 互換性契約', en: '03 / Quality Gates & API Stability' },
        bullets: {
          ja: [
            'パブリック API の機械検証：docs/PUBLIC_API_2_0.snapshot に公開シンボルを固定し、scripts/check-public-api-snapshot.sh で意図しないシグネチャ変更を検知。',
            '永続化・障害系テスト：トランザクションファサード、チェックサム検証、アップグレード永続化テスト、PocketIC 統合テストおよび監視メトリクス（allocated_bytes / orphan_bytes_estimate / page_table_bytes / zero_extent_count）を整備。',
          ],
          en: [
            'Automated API surface governance: locks all public rustdoc items in docs/PUBLIC_API_2_0.snapshot and enforces compatibility via scripts/check-public-api-snapshot.sh.',
            'Verification suite covers transaction facades, checksum flows, upgrade persistence, PocketIC tests, and stable storage telemetry metrics.',
          ],
        },
      },
      {
        heading: { ja: '04 / 明示している制約と境界', en: '04 / Explicit Constraints' },
        bullets: {
          ja: [
            'v6 → v8 の直接インプレース移行は非対応（旧バージョンでエクスポートし、新規 v8 環境へインポートする運用を明記）。',
            'MemoryId の自動予約は行わず、利用側アプリケーションが ID を選択しアップグレードを跨いで固定管理する責務分離。',
            'import / export / compact API は現行の Rust ファサードでは未公開。',
          ],
          en: [
            'No direct in-place upgrade from v6 to v8 (requires export/import into a fresh v8 instance).',
            'The crate intentionally does not reserve a MemoryId; applications must choose and persist one across upgrades.',
            'import, export, and compact are not exposed on the current Rust facade.',
          ],
        },
      },
    ],
    links: [
      { label: { ja: 'crates.io', en: 'crates.io' }, href: 'https://crates.io/crates/ic-sqlite-vfs', primary: true },
      { label: { ja: 'GitHub', en: 'GitHub' }, href: 'https://github.com/humandebri/ic-sqlite-vfs' },
    ],
  },
};

export const stackRows: StackRow[] = [
  {
    label: { ja: 'Languages', en: 'Languages' },
    items: ['TypeScript', 'Rust', 'Python', 'SQL', 'Swift'],
  },
  {
    label: { ja: 'Web / Edge', en: 'Web / Edge' },
    items: ['React', 'TanStack Start', 'Astro', 'Hono', 'Tailwind CSS', 'Cloudflare Workers / D1 / R2', 'MapLibre'],
  },
  {
    label: { ja: 'Systems / Data', en: 'Systems / Data' },
    items: ['SQLite (Custom VFS)', 'Database Design', 'WebAssembly', 'Durable Objects', 'QuickJS', 'GitHub Actions'],
  },
  {
    label: { ja: 'AI / Verify', en: 'AI / Verify' },
    items: ['RAG / Wiki-Style DB', 'AI Agent Tooling', 'Quantized LLM Inference', 'Z3 / cvc5', 'Quint', 'Verus', 'Kani', 'Lean 4'],
  },
];
