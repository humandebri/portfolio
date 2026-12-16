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
  subtitle: Record<Locale, string>;
  category: ProjectCategory;
  featured: boolean;
  summary: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
  stack: string[];
  links: ProjectLink[];
  badge?: Record<Locale, string>;
}

export interface Strength {
  number: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  tags: string[];
}

export interface StackGroup {
  title: Record<Locale, string>;
  items: string[];
}

export const profile = {
  handle: 'hude',
  githubUsername: 'humandebri',
  githubUrl: 'https://github.com/humandebri',
  cratesIoUrl: 'https://crates.io/crates/ic-sqlite-vfs',
  email: 'qwertyuiop123456@gmail.com',
  location: {
    ja: '日本',
    en: 'Japan',
  },
  role: {
    ja: 'バックエンド / フルスタック・システムエンジニア',
    en: 'Backend / Full-Stack & Systems Engineer',
  },
  availability: {
    ja: 'Web系エンジニアとして就職活動中',
    en: 'Open to Software Engineering Opportunities',
  },
  headline: {
    ja: 'Webアプリからランタイム・ストレージ基盤まで、一気通貫で設計・実装するエンジニア。',
    en: 'Building end-to-end systems — from full-stack web apps to edge runtimes, custom storage, and AI tooling.',
  },
  bio: {
    ja: 'Rust・TypeScript・Python を軸に、Cloudflare Workers を用いたモダン Web アプリ開発から、SQLite VFS・エッジ実行環境などの低レイヤー基盤、AI コーディングエージェント向けの形式検証ツールまで幅広く開発しています。',
    en: 'I build full-stack web applications on Cloudflare Workers, low-level storage and Wasm edge runtimes in Rust, and formal verification / inference tooling for AI systems — primarily in Rust, TypeScript, and Python.',
  },
  metrics: [
    {
      value: 'Rust / TS / Py',
      label: { ja: '主要開発言語', en: 'Core Languages' },
    },
    {
      value: 'Edge & Full-Stack',
      label: { ja: 'Cloudflare Workers / D1 / R2', en: 'Cloudflare Workers / D1 / R2' },
    },
    {
      value: 'crates.io v2.3',
      label: { ja: 'OSS ライブラリ公開', en: 'Published Rust Crate' },
    },
    {
      value: 'AI × Verification',
      label: { ja: '形式手法 & 量子化推論', en: 'Formal Methods & Inference' },
    },
  ],
  // 必要に応じて X / Zenn / Qiita / Email などを追加してください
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
      note: '@humandebri',
      external: true,
    },
    {
      label: 'crates.io',
      href: 'https://crates.io/crates/ic-sqlite-vfs',
      note: 'ic-sqlite-vfs',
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
      projects: string;
      strengths: string;
      stack: string;
      contact: string;
      contactCta: string;
    };
    aria: {
      primaryNav: string;
      mobileNav: string;
      switchLanguage: string;
      toggleTheme: string;
      filterGroup: string;
      filterResultTemplate: string;
    };
    contactActions: {
      sendEmail: string;
      copyEmail: string;
      copiedEmail: string;
    };
    hero: {
      ctaProjects: string;
      ctaGithub: string;
      ctaDemo: string;
    };
    sections: {
      projectsEyebrow: string;
      projectsTitle: string;
      projectsLead: string;
      otherProjectsTitle: string;
      strengthsEyebrow: string;
      strengthsTitle: string;
      stackEyebrow: string;
      stackTitle: string;
      contactEyebrow: string;
      contactTitle: string;
      contactLead: string;
    };
    filters: {
      all: string;
      web: string;
      systems: string;
      ai: string;
    };
    footer: {
      builtWith: string;
    };
  }
> = {
  ja: {
    metaTitle: 'hude | Backend / Full-Stack & Systems Engineer Portfolio',
    metaDescription:
      'Rust・TypeScript・Python を軸に、Webフルスタック開発からエッジランタイム・SQLiteストレージ基盤・AI検証ツールまで手がけるエンジニア hude のポートフォリオ。',
    nav: {
      projects: '制作物',
      strengths: '強み',
      stack: '技術スタック',
      contact: 'お問い合わせ',
      contactCta: '連絡する',
    },
    aria: {
      primaryNav: 'メインナビゲーション',
      mobileNav: 'セクション移動',
      switchLanguage: '英語ページへ切り替え',
      toggleTheme: 'ダークモードの切り替え',
      filterGroup: 'カテゴリで制作物を絞り込む',
      filterResultTemplate: '{count}件の制作物を表示中',
    },
    contactActions: {
      sendEmail: 'メールを送る',
      copyEmail: 'メールアドレスをコピー',
      copiedEmail: 'コピーしました',
    },
    hero: {
      ctaProjects: '制作物を見る',
      ctaGithub: 'GitHub を見る',
      ctaDemo: 'Live Demo (バスの旅帖)',
    },
    sections: {
      projectsEyebrow: 'SELECTED WORK',
      projectsTitle: '代表的な制作物',
      projectsLead:
        'Web アプリケーション・エッジ実行基盤・AI エンジニアリングの領域で設計から実装まで手がけた主要プロジェクトです。',
      otherProjectsTitle: 'その他の注目プロジェクト',
      strengthsEyebrow: 'ENGINEERING APPROACH',
      strengthsTitle: '強みと開発スタイル',
      stackEyebrow: 'TECH STACK',
      stackTitle: '技術スタック',
      contactEyebrow: 'CONTACT & LINKS',
      contactTitle: 'お問い合わせ・リンク',
      contactLead:
        'カジュアル面談・選考のご連絡はメールにてお気軽にご連絡ください。ソースコード・設計ドキュメント・公開パッケージは GitHub および crates.io にて公開しています。',
    },
    filters: {
      all: 'すべて',
      web: 'Web / フルスタック',
      systems: 'システム / エッジ基盤',
      ai: 'AI / ツール',
    },
    footer: {
      builtWith: 'Built with Astro, Tailwind CSS v4 & Cloudflare Workers',
    },
  },
  en: {
    metaTitle: 'hude | Backend / Full-Stack & Systems Engineer Portfolio',
    metaDescription:
      'Portfolio of hude — software engineer building full-stack web apps, custom SQLite storage, Wasm edge runtimes, and AI tooling in Rust, TypeScript, and Python.',
    nav: {
      projects: 'Projects',
      strengths: 'Strengths',
      stack: 'Stack',
      contact: 'Contact',
      contactCta: 'Email',
    },
    aria: {
      primaryNav: 'Primary navigation',
      mobileNav: 'Section navigation',
      switchLanguage: 'Switch to Japanese page',
      toggleTheme: 'Toggle dark mode',
      filterGroup: 'Filter projects by category',
      filterResultTemplate: 'Showing {count} projects',
    },
    contactActions: {
      sendEmail: 'Send Email',
      copyEmail: 'Copy Email',
      copiedEmail: 'Copied',
    },
    hero: {
      ctaProjects: 'View Projects',
      ctaGithub: 'GitHub Profile',
      ctaDemo: 'Live Demo (route-bus)',
    },
    sections: {
      projectsEyebrow: 'SELECTED WORK',
      projectsTitle: 'Featured Projects',
      projectsLead:
        'Key engineering projects spanning full-stack web applications, edge & storage infrastructure, and AI verification tooling.',
      otherProjectsTitle: 'Other Notable Projects',
      strengthsEyebrow: 'ENGINEERING APPROACH',
      strengthsTitle: 'Core Strengths',
      stackEyebrow: 'TECH STACK',
      stackTitle: 'Technical Stack',
      contactEyebrow: 'CONTACT & LINKS',
      contactTitle: 'Contact & Links',
      contactLead:
        'Feel free to reach out via email for software engineering opportunities or casual chats. Source code and published crates are available on GitHub and crates.io.',
    },
    filters: {
      all: 'All',
      web: 'Web & Full-Stack',
      systems: 'Systems & Edge',
      ai: 'AI & Tooling',
    },
    footer: {
      builtWith: 'Built with Astro, Tailwind CSS v4 & Cloudflare Workers',
    },
  },
};

export const projects: Project[] = [
  {
    id: 'route-bus',
    name: 'バスの旅帖 (route-bus)',
    subtitle: {
      ja: '全国観光路線バスマップ & データパイプライン',
      en: 'Nationwide Sightseeing Bus Route Map & Data Pipeline',
    },
    category: 'web',
    featured: true,
    badge: {
      ja: 'Live Demo 公開中',
      en: 'Live Demo',
    },
    summary: {
      ja: '全国の観光路線バスから停留所周辺のスポットを探索できるフルスタック Web アプリ。自治体・GTFS・観光データを統合する Python パイプラインから、MapLibre 地図 UI・Cloudflare エッジ配信まで一貫構築。',
      en: 'Full-stack transit & sightseeing discovery map app powered by an automated Python data pipeline (GTFS + municipal tourism datasets), MapLibre vector tiles, and Cloudflare Workers/D1/R2.',
    },
    highlights: {
      ja: [
        '661系統・2,259地点・12,434関連を扱うデータ収集・名寄せ・タイル生成（Tippecanoe）パイプラインを整備',
        'TanStack Start + React + TypeScript + MapLibre による型安全かつ軽快な地図インタラクション',
        'Cloudflare Workers / D1 / R2 を活用し、ローカル検証環境と本番エッジ配信を分離設計',
      ],
      en: [
        'Built an end-to-end ingestion, deduplication, and Tippecanoe vector-tile pipeline covering 661 routes and 2,259 spots',
        'Type-safe full-stack React UI with TanStack Start, TypeScript, and MapLibre GL',
        'Deployed on Cloudflare Workers with D1 & R2 and isolated local preview storage',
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
    id: 'ic-cell',
    name: 'ic-cell',
    subtitle: {
      ja: 'セルフホスト Durable Objects ランタイム',
      en: 'Self-Hosted Durable Objects Runtime',
    },
    category: 'systems',
    featured: true,
    badge: {
      ja: 'Rust / Distributed State',
      en: 'Rust / Distributed State',
    },
    summary: {
      ja: 'Cloudflare Workers / Durable Objects 互換のオフチェーン実行環境（celld）と、自作の Rust SQLite VFS を統合。実行環境を自由に選びながら、コンセンサス付きの永続ストレージへ状態を保持する基盤を実装。',
      en: 'Combines an off-chain Workers/Durable Objects-compatible runtime (celld) with a custom Rust SQLite VFS so compute can run anywhere while persistent state stays consensus-backed.',
    },
    highlights: {
      ja: [
        'Single-writer モデルと SQLite ページ単位の永続化という共通構造に着目し、実行層と永続層を疎結合に統合',
        '自作ライブラリ ic-sqlite-vfs をコア永続化基盤として組み込み、障害復旧と一貫性を担保',
        'エッジステートフル実行アーキテクチャの内部構造を自前実装レベルで検証',
      ],
      en: [
        'Unified single-writer Cell execution with page-level SQLite persistence across decoupled compute and storage layers',
        'Integrated custom ic-sqlite-vfs crate as the durable storage backend for crash recovery and consistency',
        'Demonstrates deep implementation-level understanding of stateful edge architectures',
      ],
    },
    stack: ['Rust', 'SQLite', 'Wasm', 'Durable Objects', 'Distributed Systems'],
    links: [
      {
        label: { ja: 'GitHub', en: 'GitHub' },
        href: 'https://github.com/humandebri/ic-cell',
        primary: true,
      },
    ],
  },
  {
    id: 'ic-sqlite-vfs',
    name: 'ic-sqlite-vfs',
    subtitle: {
      ja: 'Wasm 永続仮想メモリ向け Rust 製カスタム SQLite VFS',
      en: 'Custom SQLite VFS (sqlite3_vfs) in Rust for Wasm Virtual Memory',
    },
    category: 'systems',
    featured: true,
    badge: {
      ja: 'crates.io 公開 (v2.3.0)',
      en: 'Published on crates.io',
    },
    summary: {
      ja: 'POSIX ファイルや WASI ファイルシステムを介さず、SQLite の論理ページを Wasm の永続仮想メモリへ直接マッピングするカスタム sqlite3_vfs を Rust で実装・OSS 公開。',
      en: 'A Rust sqlite3_vfs implementation that maps SQLite pager reads/writes directly onto persistent Wasm virtual memory without POSIX or WASI filesystem layers.',
    },
    highlights: {
      ja: [
        'SQLite pager → カスタム VFS → 仮想メモリページ直結のシンプルな階層でオーバーヘッドを削減',
        'トランザクションファサード・チェックサム検証・アップグレード永続化テストを完備',
        'API 安定性契約（2.x）とリリースゲートを定義し、crates.io / docs.rs にて継続メンテナンス',
      ],
      en: [
        'Direct SQLite pager-to-virtual-memory mapping with zero POSIX/WASI filesystem overhead',
        'Includes transaction facade, checksum verification, and upgrade persistence test suite',
        'Maintained on crates.io & docs.rs with explicit 2.x API stability contracts',
      ],
    },
    stack: ['Rust', 'SQLite C API', 'Wasm', 'Storage Engine', 'OSS'],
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
    id: 'ic-hono',
    name: 'ic-hono',
    subtitle: {
      ja: 'Worker 互換 Hono エッジランタイムカーネル',
      en: 'Worker-Compatible Hono Runtime Kernel in Rust/Wasm',
    },
    category: 'web',
    featured: true,
    badge: {
      ja: 'Hono / Web Standards',
      en: 'Hono / Web Standards',
    },
    summary: {
      ja: 'QuickJS と Rust/Wasm を組み合わせ、Hono の app.fetch() や Web Standards API（Fetch / Crypto / Cache）を Wasm コンテナ上で動かす Worker 互換ランタイムカーネルを実装。',
      en: 'An open-source QuickJS + Rust/Wasm durable edge runtime kernel enabling bundled Hono applications with a Worker-compatible Fetch, Crypto, and Cache API subset.',
    },
    highlights: {
      ja: [
        'Request / Response / Headers / URL / crypto.subtle / Cache API サブセットを Rust ↔ JS ブリッジで実装',
        'ランタイム・Web API 層・HTTP ブリッジ・永続 KV ストアを4クレートに責務分離',
        'バンドル・環境変数の永続保存とランタイムロールバック機構を設計',
      ],
      en: [
        'Implemented Fetch, Request/Response, Web Crypto (SHA-256/HMAC), and Cache API subsets over a Rust ↔ QuickJS bridge',
        'Cleanly modularized into 4 crates: runtime kernel, web standards, HTTP bridge, and persistent store',
        'Supports durable bundle/env storage and runtime rollback',
      ],
    },
    stack: ['Rust', 'TypeScript', 'Hono', 'QuickJS', 'Web Standards', 'Wasm'],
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
    subtitle: {
      ja: 'コーディングエージェント向け形式検証オーケストレーター',
      en: 'Formal Verification Orchestrator for Coding Agents',
    },
    category: 'ai',
    featured: true,
    badge: {
      ja: 'AI Agent × Formal Methods',
      en: 'AI Agent × Formal Methods',
    },
    summary: {
      ja: 'Z3 / cvc5・Quint・Verus・Kani・Lean 4 を統一インターフェースで実行し、AI コーディングエージェントが反例駆動で仕様・コードの正当性を検証できるスキル＆CLI オーケストレーター。',
      en: 'Agent-ready formal verification orchestrator unifying Z3/cvc5, Quint, Verus, Kani, and Lean 4 in a counterexample-driven workflow with reproducible audit artifacts.',
    },
    highlights: {
      ja: [
        '外部 Python 依存ゼロで動作し、SMT・モデル検査・Rust 検証・定理証明を単一 CLI で実行・検出',
        '全実行について入力/ログの SHA256・ツールバージョン・構造化 JSON エビデンスを自動保存',
        'Lean の sorry 依存や未信頼公理を検出して終了コードで厳格に分類（CI 統合済み）',
      ],
      en: [
        'Zero external Python dependencies; auto-detects and orchestrates SMT, model checking, Rust verification, and theorem provers',
        'Captures structured JSON evidence, SHA256 hashes, stdout/stderr, and tool versions for every run',
        'Strictly flags counterexamples, untrusted axioms, and Lean sorry usage with GitHub Actions CI',
      ],
    },
    stack: ['Python', 'Z3 / cvc5', 'Quint', 'Verus', 'Kani', 'Lean 4', 'AI Agents'],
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
    subtitle: {
      ja: 'Git-native 2D 建築製図ツール（Jw_cad 互換）',
      en: 'Git-Native 2D Architectural Drafting Tooling',
    },
    category: 'systems',
    featured: true,
    badge: {
      ja: 'Rust / Domain Tooling',
      en: 'Rust / Domain Tooling',
    },
    summary: {
      ja: 'Jw_cad スタイルの 2D 建築図面を、人間と AI エージェントの双方が安全に編集・差分確認・Git レビューできるよう再設計した Rust 製 CAD ツール群。',
      en: 'Rust-based Git-native 2D architectural CAD tooling designed so both humans and coding agents can safely edit, validate, diff, and review Jw_cad-style drawings.',
    },
    highlights: {
      ja: [
        'バイナリ図面を AI 編集可能な NDJSON / TOML ソースとして定義し、意味的な Git Diff・厳格バリデーションを実現',
        'トランザクション編集（Undo/Redo・レイヤー権限・リビジョン検証）と幾何操作（fillet / chamfer / stretch 等）を実装',
        'Jw_cad（JWW）境界インポート/エクスポートおよびスタイル付き PDF / SVG 出力に対応',
      ],
      en: [
        'Replaces opaque binaries with AI-editable NDJSON/TOML source, enabling strict validation and semantic Git diffs',
        'Transactional geometry editor with Undo/Redo, layer permissions, snapping, fillet/chamfer, and stretch operations',
        'Supports Jw_cad (JWW) boundary import/export and styled PDF/SVG rendering',
      ],
    },
    stack: ['Rust', 'NDJSON / TOML', 'SVG / PDF', 'Geometry', 'Git-Native'],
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
    subtitle: {
      ja: 'INT8 量子化 4B 意思決定推論ランタイム & Web Playground',
      en: 'INT8 Quantized 4B Decision Inference Runtime & Web Playground',
    },
    category: 'ai',
    featured: false,
    summary: {
      ja: 'Qwen3.5-4B（INT8 バックボーン＋F32 LoRA）の推論ランタイムを Rust/Wasm で実装し、Python クライアントと React Web Worker プレイグラウンドを提供。',
      en: 'Rust/Wasm inference runtime for an INT8-quantized 4B text decision model (Qwen3.5-4B + LoRA), complete with a Python client and React Web Worker playground.',
    },
    highlights: {
      ja: ['Rust/Wasm 推論コア + React Web Worker UI + 公開プレイグラウンド'],
      en: ['Rust/Wasm inference core, Python client, and live React Web Worker playground'],
    },
    stack: ['Rust', 'Wasm', 'Python', 'React', 'Web Worker', 'INT8 Quantization'],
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
    subtitle: {
      ja: 'サーバーレス多言語テキスト埋め込み推論（384次元）',
      en: 'Serverless Multilingual Text Embedding Inference in Rust/Wasm',
    },
    category: 'ai',
    featured: false,
    summary: {
      ja: '384次元の多言語テキスト埋め込みベクトルを Rust/Wasm 上でサーバーレス推論するエンジン。',
      en: 'Serverless 384-dimensional multilingual text embedding engine implemented in Rust/Wasm.',
    },
    highlights: {
      ja: ['軽量・決定論的な多言語ベクトル生成を Wasm 上で完結'],
      en: ['Deterministic multilingual vector generation running directly in Wasm'],
    },
    stack: ['Rust', 'Wasm', 'NLP / Embeddings'],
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
    subtitle: {
      ja: 'iOS / macOS 向け Swift ネイティブ通信パッケージ',
      en: 'Native Swift Package for Apple Platforms',
    },
    category: 'systems',
    featured: false,
    summary: {
      ja: 'iOS / macOS アプリからバックエンドサービスを直接呼び出すための Swift Package（★2）。',
      en: 'Swift Package enabling native iOS and macOS apps to communicate directly with distributed Wasm services.',
    },
    highlights: {
      ja: ['Web・システム領域に加えて Swift ネイティブクライアント開発にも対応'],
      en: ['Extends engineering coverage to native Apple platforms via Swift Package Manager'],
    },
    stack: ['Swift', 'iOS / macOS', 'SPM'],
    links: [
      {
        label: { ja: 'GitHub', en: 'GitHub' },
        href: 'https://github.com/humandebri/ICNativeClient',
      },
    ],
  },
];

export const strengths: Strength[] = [
  {
    number: '01',
    title: {
      ja: 'Web フルスタックからデータ基盤まで一気通貫',
      en: 'Full-Stack Web & Data Pipelines End-to-End',
    },
    description: {
      ja: 'TanStack Start・React・TypeScript・Cloudflare Workers/D1/R2 によるアプリ開発から、Python を用いたデータ収集・正規化・配信最適化まで、ユーザーに届くプロダクト全体を一貫して設計・運用できます。',
      en: 'From interactive React/TypeScript interfaces and Cloudflare Workers/D1/R2 APIs to Python ingestion pipelines, I design and ship complete web products cleanly.',
    },
    tags: ['TypeScript', 'TanStack Start', 'Cloudflare Workers', 'Python'],
  },
  {
    number: '02',
    title: {
      ja: 'ランタイム・ストレージ層の深い実装力',
      en: 'Deep Systems, Runtime & Storage Engineering',
    },
    description: {
      ja: 'SQLite VFS の自作（crates.io 公開）、QuickJS ベースの Worker 互換ランタイム、Durable Objects 互換基盤など、普段利用するインフラの仕組みを低レイヤーから理解し自前で実装できる点が強みです。',
      en: 'I go beneath abstractions—authoring custom SQLite VFS implementations, Worker-compatible JS runtimes, and durable state engines in Rust and Wasm.',
    },
    tags: ['Rust', 'SQLite Internals', 'Wasm', 'Edge Runtimes'],
  },
  {
    number: '03',
    title: {
      ja: 'AI エージェント活用 × 検証可能な設計',
      en: 'AI-Native Tooling & Verifiable Engineering',
    },
    description: {
      ja: 'AI が扱いやすいデータ契約（CAD の NDJSON/TOML 設計）や、形式検証ツール（Z3 / Verus / Kani / Lean 4）をエージェントと組み合わせた品質保証など、AI 時代の実用的な開発ワークフロー構築を得意としています。',
      en: 'I design AI-editable formats and counterexample-driven formal verification workflows so human and agent engineers can ship reliable software faster.',
    },
    tags: ['AI Agents', 'Formal Verification', 'Schema Design', 'CI/CD'],
  },
];

export const stackGroups: StackGroup[] = [
  {
    title: { ja: '主要言語', en: 'Languages' },
    items: ['Rust', 'TypeScript', 'Python', 'SQL', 'Swift'],
  },
  {
    title: { ja: 'Web / エッジ / クラウド', en: 'Web, Edge & Cloud' },
    items: [
      'React',
      'TanStack Start',
      'Astro',
      'Hono',
      'Tailwind CSS',
      'Cloudflare Workers / D1 / R2',
      'MapLibre',
      'GitHub Actions',
    ],
  },
  {
    title: { ja: 'システム / ストレージ', en: 'Systems & Storage' },
    items: ['SQLite (Custom VFS)', 'WebAssembly (Wasm)', 'Durable Objects', 'QuickJS', 'Linux / Git'],
  },
  {
    title: { ja: 'AI / 検証 / ツール', en: 'AI & Verification' },
    items: ['Quantized LLM / Embedding Inference', 'Coding Agent Workflows', 'Z3 / cvc5', 'Quint', 'Verus / Kani', 'Lean 4'],
  },
];
