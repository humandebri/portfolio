export type Locale = 'ja' | 'en';

export type ProjectCategory = 'web' | 'systems' | 'ai';

export interface ProjectLink {
  label: Record<Locale, string>;
  href: string;
  primary?: boolean;
}

export interface Project {
  id: string;
  name: string;
  year: string;
  scope: Record<Locale, string>;
  category: ProjectCategory;
  featured: boolean;
  summary: Record<Locale, string>;
  details: Record<Locale, string[]>;
  stack: string[];
  links: ProjectLink[];
}

export interface StackRow {
  label: Record<Locale, string>;
  items: string[];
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
    ja: 'Software Engineer — Web / Systems',
    en: 'Software Engineer — Web / Systems',
  },
  status: {
    ja: 'Web系エンジニアとして就職活動中',
    en: 'Seeking software engineering roles',
  },
  lead: {
    ja: '建築からソフトウェアへ。Rust・TypeScript・Python で、Web アプリケーションからストレージ・エッジ実行基盤・検証ツールまで書いています。',
    en: 'From architecture to software. I write web applications, storage and edge runtimes, and verification tooling in Rust, TypeScript, and Python.',
  },
  background: {
    ja: [
      'フロントエンドとバックエンドの実装だけでなく、その下で動く SQLite VFS や Wasm ランタイムまで自分で書いて仕組みを確かめるスタイルです。',
      'Web プロダクト（Cloudflare Workers / D1 / R2 / TanStack Start）と、低レイヤー・データ契約の設計（Rust / 形式検証 / Git-native CAD）の両方を手がけています。',
    ],
    en: [
      'Beyond shipping web applications, I build the underlying layers—custom SQLite VFS, Wasm edge runtimes, and verification pipelines—to understand systems from first principles.',
      'My recent work spans full-stack Cloudflare Workers apps, published Rust storage crates, and developer tooling for AI coding agents.',
    ],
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

export const uiText: Record<
  Locale,
  {
    metaTitle: string;
    metaDescription: string;
    nav: {
      work: string;
      about: string;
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
      about: string;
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
    };
  }
> = {
  ja: {
    metaTitle: 'hude — Software Engineer',
    metaDescription:
      'Rust・TypeScript・Python で Web アプリケーション、SQLite VFS、エッジランタイム、検証ツールを開発するエンジニア hude のポートフォリオ。',
    nav: {
      work: 'Work',
      about: 'About',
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
      about: 'About',
      stack: 'Technical Stack',
      contact: 'Contact',
    },
    filters: {
      all: 'All',
      web: 'Web',
      systems: 'Systems',
      ai: 'AI / Verify',
    },
    actions: {
      copyEmail: 'Copy',
      copiedEmail: 'Copied',
      sendEmail: 'Send Email',
    },
  },
  en: {
    metaTitle: 'hude — Software Engineer',
    metaDescription:
      'Portfolio of hude — software engineer building web apps, custom SQLite VFS, edge runtimes, and verification tooling in Rust, TypeScript, and Python.',
    nav: {
      work: 'Work',
      about: 'About',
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
      about: 'About',
      stack: 'Technical Stack',
      contact: 'Contact',
    },
    filters: {
      all: 'All',
      web: 'Web',
      systems: 'Systems',
      ai: 'AI / Verify',
    },
    actions: {
      copyEmail: 'Copy',
      copiedEmail: 'Copied',
      sendEmail: 'Send Email',
    },
  },
};

export const projects: Project[] = [
  {
    id: 'route-bus',
    name: 'バスの旅帖 (route-bus)',
    year: '2026',
    scope: { ja: 'Full-Stack Web / Data Pipeline', en: 'Full-Stack Web / Data Pipeline' },
    category: 'web',
    featured: true,
    summary: {
      ja: '全国の観光路線バスから停留所周辺の観光地を探す地図 Web アプリ。自治体・GTFS のデータ収集パイプラインから Cloudflare エッジ配信まで一気通貫で実装。',
      en: 'Nationwide sightseeing bus route map app. Covers everything from GTFS and municipal data ingestion to vector-tile generation and Cloudflare edge delivery.',
    },
    details: {
      ja: [
        '661系統・2,259地点・12,434関連を統合する Python 収集・名寄せ・Tippecanoe タイル生成パイプライン',
        'TanStack Start / React / TypeScript / MapLibre GL による地図 UI と検索',
        'Cloudflare Workers / D1 / R2 で本番公開中（ローカル専用プレビューと本番を分離）',
      ],
      en: [
        'Python ingestion, deduplication, and Tippecanoe vector-tile pipeline covering 661 routes and 2,259 spots',
        'Type-safe React UI built with TanStack Start, TypeScript, and MapLibre GL',
        'Live on Cloudflare Workers / D1 / R2 with isolated local preview storage',
      ],
    },
    stack: ['TypeScript', 'TanStack Start', 'React', 'MapLibre', 'Cloudflare Workers', 'D1 / R2', 'Python'],
    links: [
      {
        label: { ja: 'Live Demo', en: 'Live Demo' },
        href: 'https://route-bus.dreamvault.workers.dev',
        primary: true,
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
    scope: { ja: 'Storage Engine / Rust OSS (v2.3.0)', en: 'Storage Engine / Rust OSS (v2.3.0)' },
    category: 'systems',
    featured: true,
    summary: {
      ja: 'POSIX や WASI ファイル層を介さず、SQLite ページを Wasm の永続仮想メモリへ直接読み書きするカスタム sqlite3_vfs。crates.io に公開・継続保守。',
      en: 'Custom Rust sqlite3_vfs mapping SQLite pager reads and writes directly onto persistent Wasm virtual memory without POSIX or WASI filesystem layers.',
    },
    details: {
      ja: [
        'SQLite pager → カスタム VFS → 仮想メモリページ直結の構造でファイル層オーバーヘッドを排除',
        'トランザクションファサード、チェックサム検証、アップグレード永続化テストを実装',
        '2.x 系の API 安定性契約とリリースゲートを定義して crates.io / docs.rs へ公開',
      ],
      en: [
        'Direct pager-to-virtual-memory mapping with zero POSIX/WASI filesystem overhead',
        'Transaction facade, checksum verification, and upgrade persistence test suite',
        'Published on crates.io and docs.rs with an explicit 2.x API stability contract',
      ],
    },
    stack: ['Rust', 'SQLite C API', 'Wasm', 'crates.io'],
    links: [
      {
        label: { ja: 'GitHub', en: 'GitHub' },
        href: 'https://github.com/humandebri/ic-sqlite-vfs',
        primary: true,
      },
      {
        label: { ja: 'crates.io', en: 'crates.io' },
        href: 'https://crates.io/crates/ic-sqlite-vfs',
      },
    ],
  },
  {
    id: 'ic-cell',
    name: 'ic-cell',
    year: '2026',
    scope: { ja: 'Distributed State Runtime', en: 'Distributed State Runtime' },
    category: 'systems',
    featured: true,
    summary: {
      ja: 'Workers / Durable Objects 互換のオフチェーン実行環境（celld）と自作 ic-sqlite-vfs を結合した、セルフホスト型 Durable Objects ランタイム。',
      en: 'Self-hosted Durable Objects runtime combining an off-chain Workers-compatible execution layer (celld) with ic-sqlite-vfs for consensus-backed state.',
    },
    details: {
      ja: [
        'Single-writer 実行と SQLite ページ単位の永続化という構造的一致を活かし、計算層と永続層を疎結合に統合',
        '自作クレート ic-sqlite-vfs を永続化バックエンドとして組み込み、障害復旧と一貫性を確保',
      ],
      en: [
        'Decouples compute from durable storage by aligning single-writer Cell execution with page-level SQLite persistence',
        'Integrates ic-sqlite-vfs directly as the durable backend for crash recovery and consistency',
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
    scope: { ja: 'Edge Runtime Kernel', en: 'Edge Runtime Kernel' },
    category: 'web',
    featured: true,
    summary: {
      ja: 'QuickJS + Rust/Wasm 上で Hono の app.fetch() と Web Standards API サブセットを動作させる Worker 互換ランタイムカーネル。',
      en: 'QuickJS + Rust/Wasm edge runtime kernel running bundled Hono apps with a Worker-compatible Fetch, Crypto, and Cache API subset.',
    },
    details: {
      ja: [
        'Request / Response / Headers / URL / crypto.subtle / Cache API を Rust ↔ QuickJS ブリッジで実装',
        'ランタイム・Web API・HTTP ブリッジ・永続 KV ストアの4クレートに責務分離し、ロールバックに対応',
      ],
      en: [
        'Implements Fetch, Request/Response, Web Crypto (SHA-256/HMAC), and Cache API over a Rust ↔ QuickJS bridge',
        'Modularized into 4 crates with durable bundle/env storage and runtime rollback',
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
    scope: { ja: 'AI Agent Tooling / Formal Methods', en: 'AI Agent Tooling / Formal Methods' },
    category: 'ai',
    featured: true,
    summary: {
      ja: 'Z3 / cvc5・Quint・Verus・Kani・Lean 4 を統一 CLI で実行し、コーディングエージェントが反例駆動で検証を回せるオーケストレーター。',
      en: 'Zero-dependency Python orchestrator uniting Z3/cvc5, Quint, Verus, Kani, and Lean 4 for counterexample-driven verification by coding agents.',
    },
    details: {
      ja: [
        '外部 Python 依存ゼロ。検証器の自動検出から実行・構造化 JSON / SHA256 エビデンス出力まで単一 CLI で完結',
        '反例検出や Lean の sorry / 未信頼公理を終了コードで厳格分類し、GitHub Actions CI へ統合',
      ],
      en: [
        'Zero external Python dependencies; auto-detects provers and records JSON evidence with SHA256 hashes and tool versions',
        'Strictly classifies counterexamples and untrusted axioms/sorry with CI integration',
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
    id: 'cad',
    name: 'CAD',
    year: '2026',
    scope: { ja: 'Git-Native 2D Drafting Tool', en: 'Git-Native 2D Drafting Tool' },
    category: 'systems',
    featured: true,
    summary: {
      ja: 'Jw_cad スタイルの 2D 建築図面を、人間と AI が安全に編集・差分確認・Git レビューできる NDJSON / TOML ソースとして再設計した Rust 製 CAD。',
      en: 'Rust-based Git-native 2D architectural CAD replacing opaque binaries with AI-editable NDJSON/TOML source, strict validation, and styled PDF/SVG output.',
    },
    details: {
      ja: [
        'バイナリ図面をスキーマ定義済み NDJSON / TOML 化し、意味的な Git Diff と厳格バリデーションを実現',
        'トランザクション編集（Undo/Redo・レイヤー権限・fillet/chamfer/stretch 等）と JWW 入出力・PDF/SVG 出力に対応',
      ],
      en: [
        'Schema-driven NDJSON/TOML source format enabling semantic Git diffs and strict validation',
        'Transactional geometry editor (Undo/Redo, snapping, fillet/chamfer/stretch), JWW import/export, and styled PDF/SVG output',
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
  },
  {
    id: 'ic-imajev',
    name: 'ic-imajev',
    year: '2026',
    scope: { ja: 'Quantized Inference Runtime', en: 'Quantized Inference Runtime' },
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
    scope: { ja: 'Text Embedding Engine', en: 'Text Embedding Engine' },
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
    scope: { ja: 'Swift Package (iOS / macOS)', en: 'Swift Package (iOS / macOS)' },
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

export const stackRows: StackRow[] = [
  {
    label: { ja: 'Languages', en: 'Languages' },
    items: ['Rust', 'TypeScript', 'Python', 'SQL', 'Swift'],
  },
  {
    label: { ja: 'Web / Edge', en: 'Web / Edge' },
    items: ['React', 'TanStack Start', 'Astro', 'Hono', 'Tailwind CSS', 'Cloudflare Workers / D1 / R2', 'MapLibre'],
  },
  {
    label: { ja: 'Systems / Data', en: 'Systems / Data' },
    items: ['SQLite (Custom VFS)', 'WebAssembly', 'Durable Objects', 'QuickJS', 'GitHub Actions'],
  },
  {
    label: { ja: 'AI / Verify', en: 'AI / Verify' },
    items: ['Quantized LLM Inference', 'Coding Agent Tooling', 'Z3 / cvc5', 'Quint', 'Verus', 'Kani', 'Lean 4'],
  },
];
