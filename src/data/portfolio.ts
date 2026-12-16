export type Locale = 'ja' | 'en';

export interface ProjectLink {
  label: Record<Locale, string>;
  href: string;
  primary?: boolean;
  internal?: boolean;
}

export interface Project {
  id: string;
  name: string;
  period: string;
  ownership: Record<Locale, string>;
  status: Record<Locale, string>;
  scope: Record<Locale, string>;
  featured: boolean;
  summary: Record<Locale, string>;
  details: Record<Locale, string[]>;
  stack: string[];
  links: ProjectLink[];
  image?: {
    src: string;
    width: number;
    height: number;
    alt: Record<Locale, string>;
    caption: Record<Locale, string>;
    invertInDark?: boolean;
  };
}

export interface ExperienceItem {
  periodLabel: Record<Locale, string>;
  role: Record<Locale, string>;
  summary: Record<Locale, string>;
  bullets: Record<Locale, string[]>;
  stack: string[];
  evidenceLink?: {
    label: Record<Locale, string>;
    href: string;
  };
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
  image?: {
    src: string;
    width: number;
    height: number;
    alt: Record<Locale, string>;
    caption: Record<Locale, string>;
    invertInDark?: boolean;
  };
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
  email: 'kotaro.y0921@gmail.com',
  role: {
    ja: 'バックエンド / フルスタック / AIエージェントエンジニア',
    en: 'Backend / Full-Stack & AI Agent Engineer',
  },
  status: {
    ja: 'フリーランス（正社員エンジニア職で転職活動中）',
    en: 'Freelance — Open to Full-Time Engineering Roles',
  },
  lead: {
    ja: '大学院修了後、ハウスメーカーにて約6年半（構造研究・住宅設計・施設設計）勤務したのちソフトウェアエンジニアとして独立。DB設計を軸としたWebアプリ・EC開発や、AIエージェント向けの永続ナレッジ基盤・リモートMCPサーバー開発（TypeScript / Rust / Python）を手がけています。',
    en: 'After ~6.5 years in structural research and architectural execution design at a housing manufacturer, I transitioned into software engineering. I build database-driven web/e-commerce systems and persistent knowledge infrastructure & remote MCP servers for AI agents in TypeScript, Rust, and Python.',
  },
  specLabels: {
    status: { ja: '現在の状況', en: 'Status' },
    career: { ja: 'これまでの経歴', en: 'Background' },
    careerValue: {
      ja: 'ハウスメーカー（約6年半）→ Web/EC・AI基盤開発',
      en: 'Housing R&D & Design (~6.5 yrs) → Web/EC & AI Infra',
    },
    activity: { ja: 'GitHub 活動', en: 'GitHub Activity' },
    activityValue: {
      ja: '2022年1月〜（公開リポジトリ 100+）',
      en: 'Since Jan 2022 (100+ public repos)',
    },
    core: { ja: '主要言語', en: 'Core' },
    oss: { ja: '公開クレート', en: 'Published Crate' },
    email: { ja: '連絡先', en: 'Email' },
  },
  socialLinks: [
    {
      label: 'Email',
      href: 'mailto:kotaro.y0921@gmail.com',
      note: 'kotaro.y0921@gmail.com',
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
    periodLabel: { ja: '2026.01 – 現在', en: '2026.01 – Present' },
    role: {
      ja: 'AIエージェント向け永続ナレッジ基盤・リモートMCPサーバー開発（AIメモリ開発企業）',
      en: 'Persistent Knowledge Infrastructure & Remote MCP Servers (AI Memory Company)',
    },
    summary: {
      ja: 'コーディングエージェントが知識・出典・スキルを永続管理するためのナレッジ基盤およびリモートMCPサーバーを、アーキテクチャ設計から実装・評価基盤整備・継続運用まで担当。',
      en: 'Designing, building, and operating persistent knowledge infrastructure and remote MCP servers enabling coding agents to manage knowledge, citations, and skills.',
    },
    bullets: {
      ja: [
        'ベクトルDB単体のRAGでは追跡しにくい最新の判断・出典・ノート間関係を扱うため、memory / knowledge / skill / session の4ストア＋出典ルートを持つ構造化VFSスキーマを設計',
        'リモートMCPサーバー、Web UI、CLI、ブラウザ拡張、iOSアプリからの同時更新競合を防ぐ etag 楽観的排他制御・アトミックバッチ書き込み・ロール制御を実装',
        '自作した Rust 製ストレージ基盤 ic-sqlite-vfs の本番導入・保守および回帰検証用の評価スイート・ベンチマークを整備',
      ],
      en: [
        'Designed a structured 4-store VFS schema (memory, knowledge, skill, session + source citations) to complement vector RAG',
        'Implemented etag optimistic concurrency control, atomic batch writes, and role-based access across Remote MCP, Web UI, CLI, browser extension, and iOS clients',
        'Integrated custom Rust storage crate ic-sqlite-vfs into production workloads alongside evaluation suites and benchmarks',
      ],
    },
    stack: ['Rust', 'TypeScript', 'Python', 'Swift', 'Remote MCP', 'RAG'],
  },
  {
    periodLabel: { ja: '2025.04 – 現在', en: '2025.04 – Present' },
    role: {
      ja: 'DBベース Webアプリケーション・ECサイト・RAG開発（クライアント受託・チーム協働）',
      en: 'Database-Driven Web Applications, E-Commerce & RAG (Client Projects / Team Dev)',
    },
    summary: {
      ja: '2024年9月の独立・Web/DB技術習得期間を経て、2025年4月より業務要件・状態遷移が複雑なWebシステムおよび実店舗向けECサイトの設計・開発・本番運用を担当。',
      en: 'Following independent transition and focused Web/DB development from Sep 2024, designing, shipping, and operating production web systems and e-commerce platforms since Apr 2025.',
    },
    bullets: {
      ja: [
        '中古車アグリゲーターサイト：複数加盟社向けの条件合致マッチング・限定通知ロジックや、オークション機能の期限区分・締切タイミングの状態管理をDBスキーマ（Supabase / PostgreSQL、SQLite）とバックエンド（TypeScript / Rust / Cloudflare Workers / AWS EC2）へ実装',
        'ベーグル専門店ECサイト：「店頭受け取り」と「通販（配送）」の2系統が混在する注文区分のデータモデル設計、決済連携、注文〜キャンセルフロー（状態遷移・データ整合性）を構築・運用',
        'LLM API および RAG を用いた検索・生成機能の設計・実装',
      ],
      en: [
        'Used-car aggregator: designed conditional dealer notifications and auction deadline state machines across Supabase (PostgreSQL), SQLite, TypeScript/Rust, Cloudflare Workers, and AWS EC2',
        'Specialty bagel shop e-commerce: modeled dual fulfillment flows (in-store pickup vs. shipping), payment integration, and order/cancellation state consistency',
        'Implemented LLM API and RAG-based search and generation features',
      ],
    },
    stack: ['TypeScript', 'React', 'Next.js', 'Supabase (PostgreSQL)', 'Cloudflare Workers', 'AWS (EC2)'],
  },
  {
    periodLabel: { ja: '2018.04 – 2024.08（約6年半）', en: '2018.04 – 2024.08 (~6.5 yrs)' },
    role: {
      ja: 'ハウスメーカー（正社員） — 構造研究（約2年半）・住宅設計（約2年半）・施設設計（約1年半）',
      en: 'Housing Manufacturer (Full-Time) — Structural R&D (~2.5 yrs) & Architectural Design (~4 yrs)',
    },
    summary: {
      ja: '大学院修了後に入社し、構造研究での型式適合認定・載荷実験と Python データ解析を経験したのち、住宅・施設（アパート・高齢者施設）の実施設計に計約4年従事（在職中も業務内外で継続的にコーディングを実施）。',
      en: 'Joined after graduate school; worked in structural certification experiments & Python analysis (~2.5 yrs), followed by residential and facility execution design (~4 yrs total).',
    },
    bullets: {
      ja: [
        '構造研究職（約2年半）：型式適合認定・載荷実験・計測・申請文書作成、および Python を用いた力学シミュレーション・実験データの定量解析を担当',
        '住宅設計（約2年半）・施設設計（約1年半）：施主要望の構造化から、建築基準法・消防法に基づく意匠・構造・設備（電気・空調）の図面統合、現場打ち合わせ、予算・工程管理まで担当',
      ],
      en: [
        'Structural R&D (~2.5 yrs): type-certification loading tests, measurement, regulatory documentation, and Python structural mechanics simulations & quantitative analysis',
        'Residential (~2.5 yrs) & Facility Design (~1.5 yrs): translated client requirements into execution drawings and coordinated architectural, structural, and MEP systems under building/fire codes',
      ],
    },
    stack: ['Structural R&D', 'Python (Data Analysis)', 'Execution Design', 'Jw_cad'],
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
      emailBtn: string;
    };
    hero: {
      demoCta: string;
      githubCta: string;
    };
    aria: {
      primaryNav: string;
      mobileNav: string;
      switchLanguage: string;
      toggleTheme: string;
    };
    sections: {
      workEyebrow: string;
      work: string;
      workNote: string;
      archive: string;
      experienceEyebrow: string;
      experience: string;
      stackEyebrow: string;
      stack: string;
      contactEyebrow: string;
      contact: string;
      contactLead: string;
      caseStudyEyebrow: string;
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
    metaTitle: 'hude — バックエンド / フルスタック / AIエージェントエンジニア',
    metaDescription:
      'ハウスメーカーでの構造研究・建築設計（約6年半）を経て独立し、Web/EC開発およびAIエージェント向け永続ナレッジ基盤・リモートMCP開発を TypeScript / Rust / Python で手がけるエンジニア hude のポートフォリオ。',
    nav: {
      work: '制作物',
      experience: '経歴',
      stack: '技術',
      contact: '連絡先',
      emailBtn: 'メール',
    },
    hero: {
      demoCta: '公開アプリを見る: 旅バスマップ ↗',
      githubCta: 'GitHub (@humandebri) ↗',
    },
    aria: {
      primaryNav: 'メインナビゲーション',
      mobileNav: 'セクション移動',
      switchLanguage: 'Switch to English',
      toggleTheme: 'ダークモードの切り替え',
    },
    sections: {
      workEyebrow: '01 / WORK',
      work: '主な制作物・公開 OSS',
      workNote:
        '個人開発プロダクトおよび実務・技術検証を通じて公開している OSS リポジトリです（各項目に「個人開発」「業務関連 OSS」の区分を記載。ic-* は分散 Wasm 実行環境 Internet Computer 向けのストレージ・ランタイム群です）。',
      archive: 'その他の公開リポジトリ',
      experienceEyebrow: '02 / CAREER',
      experience: '職務経歴・バックグラウンド',
      stackEyebrow: '03 / STACK',
      stack: '技術スタック',
      contactEyebrow: '04 / CONTACT',
      contact: '連絡先',
      contactLead: 'カジュアル面談や選考のご連絡は、以下のメールアドレスまでお気軽にご連絡ください。',
      caseStudyEyebrow: '技術解説 / CASE STUDY',
    },
    actions: {
      copyEmail: 'アドレスをコピー',
      copiedEmail: 'コピーしました',
      sendEmail: 'メールを送る',
      backToHome: '← トップへ戻る',
    },
  },
  en: {
    metaTitle: 'hude — Backend / Full-Stack & AI Agent Engineer',
    metaDescription:
      'Portfolio of hude — software engineer with ~6.5 years in structural R&D and architectural design, building database-driven web/e-commerce apps and persistent AI agent infrastructure.',
    nav: {
      work: 'Work',
      experience: 'Career',
      stack: 'Stack',
      contact: 'Contact',
      emailBtn: 'EMAIL',
    },
    hero: {
      demoCta: 'LIVE APP: route-bus ↗',
      githubCta: 'GITHUB (@humandebri) ↗',
    },
    aria: {
      primaryNav: 'Primary navigation',
      mobileNav: 'Section navigation',
      switchLanguage: '日本語ページへ切り替え',
      toggleTheme: 'Toggle color theme',
    },
    sections: {
      workEyebrow: '01 / WORK',
      work: 'Selected Projects & Open Source',
      workNote:
        'Personal products and open-source repositories built across independent R&D and production work (each labeled Personal or Work-Related OSS; ic-* targets the Internet Computer Wasm runtime).',
      archive: 'Other Public Repositories',
      experienceEyebrow: '02 / CAREER',
      experience: 'Career & Background',
      stackEyebrow: '03 / STACK',
      stack: 'Technical Stack',
      contactEyebrow: '04 / CONTACT',
      contact: 'Contact',
      contactLead: 'Feel free to reach out by email for engineering roles or casual conversations.',
      caseStudyEyebrow: 'TECHNICAL CASE STUDY',
    },
    actions: {
      copyEmail: 'Copy Email',
      copiedEmail: 'Copied',
      sendEmail: 'Send Email',
      backToHome: '← Back to Overview',
    },
  },
};

export const projects: Project[] = [
  {
    id: 'route-bus',
    name: '旅バスマップ (route-bus)',
    period: '2026.10–',
    ownership: { ja: '個人開発', en: 'Personal Project' },
    status: { ja: '本番公開中', en: 'Live' },
    scope: { ja: 'Web アプリ / データパイプライン', en: 'Web App / Data Pipeline' },
    featured: true,
    summary: {
      ja: '路線バスを起点に停留所周辺の観光地を探す地図 Web アプリ。自治体ごとに形式が異なる GTFS・観光データの収集・名寄せパイプラインを Python で構築し、Cloudflare Workers / D1 / R2 で配信しています。',
      en: 'Sightseeing bus route map app. Pairs a Python data-cleaning pipeline for municipal & GTFS datasets with a TanStack Start + MapLibre frontend on Cloudflare Workers, D1, and R2.',
    },
    details: {
      ja: [
        '「半径 600m 以内」のような単純な距離結合では無関係な施設が混ざるため除外し、公式バス案内や名称照合で裏付けが取れた 661 系統・2,259 地点（停留所と観光地の紐づけ 12,434 件）のみを掲載',
        '文化財データで主屋・蔵・門・塀に分かれて登録される地点を施設単位に統合し、検証済みのスナップショットだけを本番 DB（D1）へ投入する運用に分離',
        '割り切った範囲：全国の完全網羅・リアルタイム運行・徒歩ルート案内は扱わず、徒歩時間は直線距離（70m/分）の目安として明示',
      ],
      en: [
        'Rejected naive 600m radius matching due to false positives; curates 661 routes, 2,259 spots, and 12,434 verified stop-to-spot links backed by official transit guides',
        'Consolidates fragmented heritage entries (main house, gate, storehouse) into single facilities and isolates validated snapshots before D1 ingestion',
        'Explicit scope limits: no realtime bus locations, turn-by-turn walking routes, or full nationwide coverage',
      ],
    },
    stack: ['TypeScript', 'TanStack Start', 'React', 'MapLibre', 'Cloudflare Workers', 'D1 / R2', 'Python'],
    links: [
      {
        label: { ja: '技術解説を読む', en: 'Read Case Study' },
        href: '/work/route-bus/',
        primary: true,
        internal: true,
      },
      {
        label: { ja: '公開サイト', en: 'Live App' },
        href: 'https://route-bus.dreamvault.workers.dev',
      },
      {
        label: { ja: 'GitHub', en: 'GitHub' },
        href: 'https://github.com/humandebri/route-bus',
      },
    ],
    image: {
      src: '/images/route-bus-preview.png',
      width: 960,
      height: 600,
      alt: {
        ja: '旅バスマップ（route-bus）の公開画面スクリーンショット',
        en: 'Live production screenshot of Tabi Bus Map (route-bus)',
      },
      caption: {
        ja: '本番公開画面（route-bus.dreamvault.workers.dev）：全国の観光路線クラスターと路線・写真検索 UI',
        en: 'Live production UI (route-bus.dreamvault.workers.dev): nationwide route clusters and photo-backed route discovery',
      },
    },
  },
  {
    id: 'ic-sqlite-vfs',
    name: 'ic-sqlite-vfs',
    period: '2026.05–',
    ownership: { ja: '業務関連 OSS (Apache-2.0)', en: 'Work-Related OSS (Apache-2.0)' },
    status: { ja: 'crates.io v2.3.0 本番採用・保守中', en: 'In Production (v2.3.0)' },
    scope: { ja: 'ストレージ基盤 / Rust クレート', en: 'Storage Engine / Rust Crate' },
    featured: true,
    summary: {
      ja: 'POSIX や WASI のファイルシステム層を挟まず、SQLite のページ読み書きを Wasm の永続仮想メモリへ直接つなぐカスタム sqlite3_vfs。crates.io に公開し、実務のナレッジ基盤の本番ストレージ層としても採用・保守しています。',
      en: 'Custom Rust sqlite3_vfs connecting SQLite pager reads and writes directly to persistent Wasm virtual memory without POSIX/WASI filesystems. Published on crates.io and adopted in production knowledge-base workloads.',
    },
    details: {
      ja: [
        'v1 系の分割ページマップ方式はキャッシュ管理が複雑になったため、v2.0 で連続領域へのインプレース配置へ設計を刷新し、読み取りキャッシュ自体を不要化',
        '公開 API の一覧をスナップショット化して CI で自動比較し、マイナー更新で破壊的変更が混入しない仕組みを運用',
        '制約の明示：旧レイアウトからの直接インプレース移行は非対応（エクスポート/再インポートが必要）。メモリ領域 ID の固定管理は呼び出し側の責務として分離',
      ],
      en: [
        'Simplified storage architecture in v2.0 by replacing segmented page-maps with contiguous in-place storage, eliminating the page-table read cache',
        'Locks the public Rust API surface in a snapshot checked in CI to prevent accidental breaking changes across 2.x releases',
        'Documented trade-offs: no direct v6→v8 in-place migration; callers own persistent MemoryId assignment across upgrades',
      ],
    },
    stack: ['Rust', 'SQLite C API', 'WebAssembly', 'crates.io'],
    links: [
      {
        label: { ja: '技術解説を読む', en: 'Read Case Study' },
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
    period: '2026.09–',
    ownership: { ja: '個人開発 · Apache-2.0', en: 'Personal · Apache-2.0' },
    status: { ja: 'Schema 0.3 開発中', en: 'Active (Schema 0.3)' },
    scope: { ja: '2D 製図ツール / Rust', en: '2D Drafting Tool / Rust' },
    featured: true,
    summary: {
      ja: '建築の実施設計で図面修正や設備統合の差分確認に苦労した原体験から開発している、Jw_cad 風の Git-native 2D 製図ツール。バイナリではなくテキスト（NDJSON / TOML）を正本とし、人間と AI が同じ図面を編集・Git レビューできます。',
      en: 'Git-native 2D drafting tool inspired by real pain managing binary drawing revisions during architectural execution design. Uses schema-validated NDJSON/TOML so both humans and coding agents can edit and diff drawings in Git.',
    },
    details: {
      ja: [
        'スコープの切り分け（ADR）：BIM/3D やクラウド同期・アプリ内 LLM は作らず、Jw_cad 文化の 2D 幾何プリミティブ編集・検査・描画に絞り、共有と履歴管理は Git に委譲',
        'Undo/Redo 付きトランザクション編集（fillet / chamfer / stretch / scale 等）、JWW 入出力、スタイル付き SVG / PDF 出力を実装',
      ],
      en: [
        'Scoped via ADR: omits BIM/3D, cloud sync, and built-in LLMs—focusing strictly on 2D primitives while delegating history and collaboration to Git',
        'Implements transactional geometry editing (Undo/Redo, fillet, chamfer, stretch, scale), JWW boundary import/export, and styled SVG/PDF output',
      ],
    },
    stack: ['Rust', 'NDJSON / TOML', 'SVG / PDF', 'JWW'],
    links: [
      {
        label: { ja: '技術解説を読む', en: 'Read Case Study' },
        href: '/work/cad/',
        primary: true,
        internal: true,
      },
      {
        label: { ja: 'GitHub', en: 'GitHub' },
        href: 'https://github.com/humandebri/CAD',
      },
    ],
    image: {
      src: '/images/cad-preview.png',
      width: 579,
      height: 322,
      alt: {
        ja: 'CAD エンジンの受け入れテスト図形（寸法線・ハッチング・円弧・建具記号）の SVG/PDF 出力',
        en: 'Acceptance test output (1:50) rendered to SVG/PDF showing dimensions, hatching, arcs, and door symbols',
      },
      caption: {
        ja: '受け入れテスト出力（1:50）：NDJSON/TOML 正本から描画した寸法線・ハッチング・円弧・建具記号の SVG / PDF',
        en: 'Acceptance test render (1:50): dimensions, hatching, arcs, and door swings generated from NDJSON/TOML source',
      },
      invertInDark: true,
    },
  },
  {
    id: 'ic-cell',
    name: 'ic-cell',
    period: '2026.11–',
    ownership: { ja: '個人開発 · MIT', en: 'Personal · MIT' },
    status: { ja: 'プロトタイプ', en: 'Prototype' },
    scope: { ja: 'ステートフル実行基盤', en: 'Stateful Runtime' },
    featured: true,
    summary: {
      ja: '自作した ic-sqlite-vfs を実際のランタイムから使って検証するために構築した、セルフホスト型 Durable Objects 基盤。オフチェーン実行環境（celld）と分散 SQLite 永続化を組み合わせています。',
      en: 'Self-hosted Durable Objects runtime prototype built as a real consumer of ic-sqlite-vfs, pairing off-chain cell execution (celld) with persistent SQLite storage.',
    },
    details: {
      ja: [
        'celld の単一ライター実行モデルと SQLite のページ単位永続化を組み合わせ、実行場所と状態の保存先を分離',
        '自作ライブラリ（ic-sqlite-vfs）を別プロダクトから呼び出すことで、公開 API の使い勝手と境界を検証',
      ],
      en: [
        'Pairs single-writer cell execution with page-level SQLite persistence to decouple compute hosts from durable state',
        'Validates ic-sqlite-vfs API ergonomics from a downstream runtime consumer',
      ],
    },
    stack: ['Rust', 'SQLite', 'Durable Objects', 'WebAssembly'],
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
    period: '2026.05–',
    ownership: { ja: '個人開発 · MIT', en: 'Personal · MIT' },
    status: { ja: 'v1 preview (0.2.0)', en: 'v1 preview (0.2.0)' },
    scope: { ja: 'Web 標準エッジランタイム', en: 'Edge Runtime Kernel' },
    featured: true,
    summary: {
      ja: 'QuickJS と Rust/Wasm を組み合わせ、Web フレームワーク Hono（app.fetch）を Wasm コンテナ上で動かす Worker 互換ランタイム。対応 API と非対応範囲を仕様として明示して設計しています。',
      en: 'QuickJS + Rust/Wasm runtime kernel capable of running bundled Hono applications over an explicitly scoped Web Standards (Fetch/Crypto/Cache) subset.',
    },
    details: {
      ja: [
        'Request / Response / Headers / URL / Web Crypto（SHA-256・HMAC）/ Cache API サブセットを Rust ↔ QuickJS ブリッジで実装し、バンドルのロールバックに対応',
        '非対応範囲の明示：Streams、DOM API、Node.js コアモジュールは v1 preview の対象外として切り分け',
      ],
      en: [
        'Implements Fetch, Web Crypto (SHA-256/HMAC), and Cache subsets across 4 modular Rust crates with bundle rollback support',
        'Explicitly excludes Streams, DOM APIs, and Node.js core modules from the v1 preview contract',
      ],
    },
    stack: ['Rust', 'TypeScript', 'Hono', 'QuickJS', 'WebAssembly'],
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
    period: '2026.11–',
    ownership: { ja: '個人開発 · MIT', en: 'Personal · MIT' },
    status: { ja: 'v0.6.0 / CI 運用中', en: 'v0.6.0 / CI' },
    scope: { ja: '形式検証 CLI / AI エージェント連携', en: 'Formal Verification CLI' },
    featured: true,
    summary: {
      ja: 'AI が生成したコードや設計のバグを反例駆動で潰すため、Z3 / cvc5・Quint・Verus・Kani・Lean 4 を単一 CLI から呼び出して検証記録を残す Python ツール。建築時代の「型式認定」の検証文化を着想源にしています。',
      en: 'Zero-dependency Python CLI uniting Z3/cvc5, Quint, Verus, Kani, and Lean 4 so coding agents can verify invariants and record audit evidence.',
    },
    details: {
      ja: [
        '外部 Python 依存ゼロ。実行ごとに入力と出力ログの SHA256 ハッシュ・検証器バージョンを JSON で保存し、再現性を確保',
        '終了コード 0 を「証明完了」ではなく「ツールが違反を報告しなかった（clean）」と厳密に定義し、Lean の sorry 残存や未信頼公理をエラーとして検出',
      ],
      en: [
        'Zero external Python dependencies; records SHA256 hashes, stdout/stderr, and prover versions in structured JSON',
        'Distinguishes clean runs from full proofs and flags Lean sorry usage or untrusted axioms in CI',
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
    period: '2026.10–',
    ownership: { ja: '業務関連 OSS (Apache-2.0)', en: 'Work-Related OSS (Apache-2.0)' },
    status: { ja: '実験公開中', en: 'Experimental' },
    scope: { ja: '量子化推論ランタイム', en: 'Quantized Inference' },
    featured: false,
    summary: {
      ja: 'オープンウェイト 4B 意思決定モデル（Qwen3.5-4B + LoRA）の INT8 量子化推論ランタイムを Rust/Wasm で実装し、Python クライアント〜React Web Worker UI まで一貫構築。',
      en: 'Rust/Wasm inference runtime for an INT8-quantized 4B decision model (Qwen3.5-4B + LoRA), complete with a Python client and React Web Worker UI.',
    },
    details: { ja: [], en: [] },
    stack: ['Rust', 'Wasm', 'Python', 'React'],
    links: [
      {
        label: { ja: 'GitHub', en: 'GitHub' },
        href: 'https://github.com/humandebri/ic-imajev',
        primary: true,
      },
    ],
  },
  {
    id: 'ic-embeddings',
    name: 'ic-embeddings',
    period: '2026.10–',
    ownership: { ja: '業務関連 OSS (MIT)', en: 'Work-Related OSS (MIT)' },
    status: { ja: '公開中', en: 'Published' },
    scope: { ja: '多言語テキスト埋め込み', en: 'Text Embeddings' },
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
    period: '2026.06–',
    ownership: { ja: '業務関連 OSS (MIT)', en: 'Work-Related OSS (MIT)' },
    status: { ja: '公開中', en: 'Published' },
    scope: { ja: 'Swift パッケージ', en: 'Swift Package' },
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
    title: '旅バスマップ (route-bus)',
    subtitle: {
      ja: '全国観光路線バスマップ — データ品質設計と Cloudflare エッジ配信',
      en: 'Nationwide Sightseeing Bus Map — Data Quality Pipeline & Edge Delivery',
    },
    image: {
      src: '/images/route-bus-preview.png',
      width: 960,
      height: 600,
      alt: {
        ja: '旅バスマップ（route-bus）の公開画面スクリーンショット',
        en: 'Live production screenshot of Tabi Bus Map (route-bus)',
      },
      caption: {
        ja: '本番公開画面（route-bus.dreamvault.workers.dev）',
        en: 'Live production UI (route-bus.dreamvault.workers.dev)',
      },
    },
    meta: [
      { label: { ja: '区分 / 担当', en: 'Ownership & Role' }, value: { ja: '個人開発（データ収集基盤・バックエンド・地図 UI まで単独実装）', en: 'Personal Project — Solo End-to-End (Data Pipeline, Backend, UI)' } },
      { label: { ja: 'データ規模', en: 'Dataset Scale' }, value: { ja: '661 系統 / 2,259 地点 / 停留所と観光地の紐づけ 12,434 件', en: '661 routes / 2,259 spots / 12,434 verified stop-to-spot links' } },
      { label: { ja: '技術構成', en: 'Tech Stack' }, value: { ja: 'TanStack Start, React, TypeScript, MapLibre, Cloudflare Workers / D1 / R2, Python', en: 'TanStack Start, React, TypeScript, MapLibre, Cloudflare Workers / D1 / R2, Python' } },
      { label: { ja: '公開状況', en: 'Status' }, value: { ja: '公開中（2026年10月〜）', en: 'Live since October 2026' } },
    ],
    sections: [
      {
        heading: { ja: '01 / 解きたかった課題', en: '01 / Problem' },
        paragraphs: {
          ja: [
            '車を使わずに地方を観光するとき、「どの路線バスに乗れば、どの停留所の近くにどんな見どころがあるか」を横断して調べる手段が乏しく、自治体の観光 PDF とバス事業者の時刻表・GTFS を個別に行き来する必要がありました。',
            '出発地から目的地への乗換検索ではなく、「路線そのものを地図上で選び、沿線の停留所と観光スポットを辿れる Web アプリ」を目指して開発しました。',
          ],
          en: [
            'Exploring regional Japan by local bus requires cross-referencing scattered municipal PDFs and GTFS feeds to see which stops actually connect to worthwhile spots.',
            'Rather than another point-to-point transit planner, I built a route-first map application for discovering sightseeing spots along local bus lines.',
          ],
        },
      },
      {
        heading: { ja: '02 / 失敗したアプローチとデータ品質の判断', en: '02 / What Failed & Key Design Decisions' },
        bullets: {
          ja: [
            '単純な距離マッチングの失敗：最初は「停留所から半径 600m 以内のスポット」を機械的に紐づけましたが、バス観光と無関係な施設やノイズが大量に混入して使い物になりませんでした。そこで距離だけの自動採用をやめ、公式の乗車・車窓ガイド、停留所名との一致、公式のバスアクセス案内があるものに掲載条件を絞り、期限切れ・開始前の GTFS も除外しました。',
            '細分化された文化財データの名寄せ：自治体や文化財データでは、同じ敷地内の「主屋・蔵・門・塀」が別々の地点として登録されていることが多く地図上で重複するため、出典と座標を照合して1つの施設単位に統合しました。',
            '生データと本番 DB の分離：収集直後の候補（build/collected）を直接 Cloudflare D1 に流し込まず、検証を通過した公開候補（build/published）だけを投入する2段構成にしました。ローカル検証用の D1/R2 保存先も本番・既定環境と分離し、安全に再投入できるようにしています。',
          ],
          en: [
            'Rejected naive 600m radius matching: pure proximity produced too many irrelevant spots. Restricted inclusion to official route guides, stop-name matches, and official bus-access references while filtering expired/future GTFS feeds.',
            'Facility consolidation: merged fragmented heritage entries (main house, gate, wall, storehouse) into single visitable facilities using source and coordinate verification.',
            'Staged ingestion: raw collected candidates (build/collected) never load directly into D1; only validated snapshots (build/published) ship, with isolated local preview state.',
          ],
        },
      },
      {
        heading: { ja: '03 / 配信アーキテクチャと出典管理', en: '03 / Delivery Architecture & Attribution' },
        bullets: {
          ja: [
            'Python パイプラインと Tippecanoe でベクタータイルと配信用スナップショットを事前生成し、Cloudflare R2 / D1 + Workers（TanStack Start + MapLibre GL）で軽量に配信しています。',
            '自治体オープンデータ・GTFS・写真ごとに利用条件が異なるため、出典ごとのライセンス記録を保持したうえで統合データを ODbL として整理しています。',
          ],
          en: [
            'Pre-builds vector tiles with Python + Tippecanoe and serves the app via TanStack Start + MapLibre GL on Cloudflare Workers, D1, and R2.',
            'Tracks per-source municipal, GTFS, and photo attribution terms alongside ODbL-licensed derived relations.',
          ],
        },
      },
      {
        heading: { ja: '04 / 現在の制約と今後の課題', en: '04 / Known Limitations & Next Steps' },
        bullets: {
          ja: [
            '全国の完全網羅、道路に沿った徒歩ルート計算、リアルタイムのバス位置情報、乗換検索には対応していません（徒歩時間は直線距離を分速 70m で割った目安表示）。',
            'バス路線の線形データが公開されていない 17 系統は、地図上の路線描画を省き、検索と公式案内リンクのみ対応しています。',
            '整理済みの 661 系統・2,259 地点スナップショットへの本番データ更新が次のマイルストーンです。',
          ],
          en: [
            'Out of scope: real-time bus tracking, turn-by-turn walking routes, and transfer planning (walking times use a 70m/min straight-line estimate).',
            '17 routes without public polyline geometry fall back to text search and official guide links.',
            'Next step: promoting the latest curated 661-route snapshot to the production D1/R2 environment.',
          ],
        },
      },
    ],
    links: [
      { label: { ja: '公開サイトを開く', en: 'Open Live App' }, href: 'https://route-bus.dreamvault.workers.dev', primary: true },
      { label: { ja: 'GitHub リポジトリ', en: 'GitHub Repository' }, href: 'https://github.com/humandebri/route-bus' },
    ],
  },
  'ic-sqlite-vfs': {
    slug: 'ic-sqlite-vfs',
    projectId: 'ic-sqlite-vfs',
    title: 'ic-sqlite-vfs',
    subtitle: {
      ja: 'Wasm 永続仮想メモリ向けカスタム SQLite VFS の設計刷新と 2.x 互換保守',
      en: 'Designing & Maintaining a Custom Rust SQLite VFS for Persistent Wasm Memory',
    },
    meta: [
      { label: { ja: '区分 / 担当', en: 'Ownership & Role' }, value: { ja: '業務関連 OSS（Apache-2.0 / 単独で設計・実装・crates.io 保守）', en: 'Work-Related OSS (Apache-2.0) — Author & Maintainer' } },
      { label: { ja: '公開バージョン', en: 'Release' }, value: { ja: 'crates.io v2.3.0（2.x 互換性契約を運用中）', en: 'crates.io v2.3.0 (active 2.x stability contract)' } },
      { label: { ja: '技術構成', en: 'Tech Stack' }, value: { ja: 'Rust, SQLite C API (sqlite3_vfs), WebAssembly (Internet Computer)', en: 'Rust, SQLite C API (sqlite3_vfs), WebAssembly (Internet Computer)' } },
      { label: { ja: '本番・応用先', en: 'Production & Downstream' }, value: { ja: 'AIナレッジ基盤で本番採用 / ic-cell のストレージ層として利用', en: 'Adopted in production knowledge-base workloads & used in ic-cell' } },
    ],
    sections: [
      {
        heading: { ja: '01 / 解きたかった課題', en: '01 / Problem' },
        paragraphs: {
          ja: [
            '分散 Wasm 実行環境（Internet Computer の Canister）上で SQLite を動かす際、POSIX ファイルシステムを模倣する中間レイヤー（WASI / stable-fs 等）を挟むと依存関係が増え、コード更新（アップグレード）時のメモリ永続性やページ配置の見通しが悪くなります。',
            'SQLite が本来必要としているのは汎用ファイルシステムではなく「ページ単位の読み書きとロック制御」であるため、POSIX 層を一切持たず SQLite の pager から永続仮想メモリ（VirtualMemory）の固定オフセットへ直接読み書きする sqlite3_vfs を Rust で実装しました。',
          ],
          en: [
            'Running SQLite inside persistent Wasm containers through POSIX/WASI filesystem emulation introduces extra dependencies and obscures how pages persist across module upgrades.',
            'Because SQLite’s pager fundamentally needs page-addressed reads/writes rather than full POSIX semantics, I implemented a custom Rust sqlite3_vfs that writes logical pages directly to fixed offsets in persistent virtual memory.',
          ],
        },
      },
      {
        heading: { ja: '02 / v2.0 での設計やり直し（分割マップから連続配置へ）', en: '02 / v2.0 Redesign: Dropping Segmented Page Maps' },
        bullets: {
          ja: [
            '初期設計の反省と刷新：v1 系では「分割ページマップ（v6 レイアウト）」とページテーブルの読み取りキャッシュを持っていましたが、キャッシュ無効化（invalidate_read_cache）や間接参照の複雑さが保守上の負担になっていました。v2.0 では思い切ってレイアウトを刷新し、基準オフセット（db_base_offset）直後に SQLite イメージをインプレース配置する v8 レイアウトへ移行してキャッシュ機構自体を削除しました。',
            '利用側の依存削減：最小限の MemoryManager 互換レイヤーをクレート内に同梱し、利用側プロジェクトが ic-stable-structures へ直接依存しなくても導入できる構成に整理しました。',
          ],
          en: [
            'Replaced segmented page-maps (v6) with contiguous in-place storage (v8): v1 relied on a page-map table and read cache whose invalidation added complexity. v2.0 stores the SQLite image directly after db_base_offset and removes the read cache altogether.',
            'Bundled a minimal MemoryManager-compatible layer so downstream consumers do not need a direct ic-stable-structures dependency.',
          ],
        },
      },
      {
        heading: { ja: '03 / OSS としての品質ゲートと互換性管理', en: '03 / Quality Gates & 2.x API Governance' },
        bullets: {
          ja: [
            '公開 API スナップショット検査：docs/PUBLIC_API_2_0.snapshot に全公開シンボルを記録し、CI スクリプト（check-public-api-snapshot.sh）で意図しないシグネチャ変更や破壊的変更を機械的にブロックしています。',
            '永続化テストと観測指標：トランザクション、チェックサム検証、モジュール更新を跨いだ永続化テスト（PocketIC）、およびメモリ使用状況を観測する安定メトリクス（allocated_bytes / orphan_bytes_estimate 等）を整備しています。',
          ],
          en: [
            'Automated semver protection: tracks every rustdoc-visible item in docs/PUBLIC_API_2_0.snapshot and enforces 2.x source compatibility in CI.',
            'Tests transaction facades, checksum verification, across-upgrade persistence (PocketIC), and stable storage monitoring fields.',
          ],
        },
      },
      {
        heading: { ja: '04 / 明示している制約と責務の境界', en: '04 / Explicit Constraints & Boundaries' },
        bullets: {
          ja: [
            '旧 v6 レイアウトから v8 への直接上書きアップグレードはサポートせず、旧版でのエクスポートと新規 v8 環境へのインポート手順をリリースノートで明記しています。',
            'メモリ領域 ID（MemoryId）はライブラリ側で勝手に予約せず、呼び出し側アプリが選択してアップグレード後も同じ ID を渡し続ける責務分離にしています。',
            'import / export / compact 用の高レベル補助 API は現行の Rust ファサードではまだ公開していません。',
          ],
          en: [
            'No automatic in-place migration from v6 to v8 (requires export and re-import into a fresh v8 instance).',
            'Does not reserve a MemoryId internally; the host application owns choosing and preserving a dedicated MemoryId across upgrades.',
            'High-level import/export/compact helpers are not yet exposed on the public Rust facade.',
          ],
        },
      },
    ],
    links: [
      { label: { ja: 'crates.io で見る', en: 'View on crates.io' }, href: 'https://crates.io/crates/ic-sqlite-vfs', primary: true },
      { label: { ja: 'GitHub リポジトリ', en: 'GitHub Repository' }, href: 'https://github.com/humandebri/ic-sqlite-vfs' },
    ],
  },
  cad: {
    slug: 'cad',
    projectId: 'cad',
    title: 'CAD — Git-Native 2D Architectural Drafting',
    subtitle: {
      ja: '建築実施設計の原体験から再設計した、テキスト正本（NDJSON / TOML）ベースの 2D 製図ツール',
      en: 'Reimagining Jw_cad-Style 2D Architectural Drafting on an AI-Editable NDJSON/TOML Source of Truth',
    },
    image: {
      src: '/images/cad-preview.png',
      width: 579,
      height: 322,
      alt: {
        ja: 'CAD エンジンの受け入れテスト図形（寸法線・ハッチング・円弧・建具記号）の SVG/PDF 出力',
        en: 'Acceptance test output (1:50) rendered to SVG/PDF showing dimensions, hatching, arcs, and door symbols',
      },
      caption: {
        ja: '受け入れテスト出力（1:50）：NDJSON/TOML 正本から描画した寸法線・ハッチング・円弧・建具記号の SVG / PDF',
        en: 'Acceptance test render (1:50): dimensions, hatching, arcs, and door swings generated from NDJSON/TOML source',
      },
      invertInDark: true,
    },
    meta: [
      { label: { ja: '区分 / 担当', en: 'Ownership & Role' }, value: { ja: '個人開発 OSS（Apache-2.0 / 設計・Rust コア・GUI まで単独実装）', en: 'Personal OSS (Apache-2.0) — Solo Architecture, Rust Core & Viewer' } },
      { label: { ja: 'フェーズ', en: 'Current Phase' }, value: { ja: 'Schema 0.3（トランザクション編集・JWW 境界入出力・PDF/SVG 描画）', en: 'Schema 0.3 (Transactional editor, JWW codec, styled PDF/SVG)' } },
      { label: { ja: '技術構成', en: 'Tech Stack' }, value: { ja: 'Rust (Cargo workspace), NDJSON / TOML, Preact / Vite / Tauri, SVG / PDF', en: 'Rust (Cargo workspace), NDJSON / TOML, Preact / Vite / Tauri, SVG / PDF' } },
      { label: { ja: '着想源', en: 'Origin' }, value: { ja: 'ハウスメーカー実施設計での設備図面統合・修正差分の管理課題', en: 'Drawing diff & coordination pain experienced in architectural execution design' } },
    ],
    sections: [
      {
        heading: { ja: '01 / 建築実務で感じた課題', en: '01 / Origin in Architectural Practice' },
        paragraphs: {
          ja: [
            'ハウスメーカーの実施設計では、意匠・構造・設備の図面を統合しながら何十回も修正を重ねますが、従来のバイナリ CAD ファイル（JWW 等）では「前回の図面からどの線・寸法・文字が変わったか」を機械的に差分レビューするのが困難でした。',
            'さらに AI コーディングエージェントが普及しても、バイナリ図面のままでは AI が安全に図面を編集・検査できません。そこで「初日からテキスト（NDJSON / TOML）を唯一の正本にする Git-native 2D CAD」を Rust で設計しました。',
          ],
          en: [
            'During building execution design, coordinating structural, architectural, and MEP drawings involves constant revisions—yet opaque binary CAD files make reviewing exact line or dimension changes error-prone.',
            'Opaque binaries also prevent coding agents from safely editing or validating drawings. I designed a Rust-based 2D CAD toolchain where human- and AI-readable NDJSON/TOML files are the sole source of truth.',
          ],
        },
      },
      {
        heading: { ja: '02 / ADR で最初に切り捨てたもの（スコープ設計）', en: '02 / Explicit Scope Boundaries (ADR)' },
        bullets: {
          ja: [
            '作らないものを先に固定：BIM / 3D / パラメトリック拘束 / 建築法規自動判定は対象外とし、日本の実務で根強い Jw_cad 文化の 2D 幾何プリミティブ（線・円弧・寸法・ハッチング・ブロック参照）に限定しました。',
            'アプリ内 LLM やクラウド同期を持たない：API キー管理・チーム権限・履歴復元を CAD 本体に抱え込まず、ローカル完結＋Git に委譲することでコア（読込・検査・描画・差分）の信頼性に集中しています。',
            '後方互換フォールバックを持たない：開発初期の複雑化を防ぐため現行スキーマ（0.3）のみを厳格に受け付け、曖昧な自動マイグレーションを排除しました。',
          ],
          en: [
            'Cut BIM/3D and parametric constraints upfront: scoped strictly to Jw_cad-style 2D geometric primitives, layers, line styles, and annotation dimensions.',
            'No embedded LLM or cloud sync: delegates version history, branching, and review to Git so the Rust core focuses purely on parsing, validation, diffing, and rendering.',
            'Strict schema discipline: accepts only the active schema contract with zero silent fallback migrations.',
          ],
        },
      },
      {
        heading: { ja: '03 / 意味付き図面 Diff・トランザクション編集・日本語 PDF', en: '03 / Semantic Diffs, Fail-Closed Editing & PDF Output' },
        bullets: {
          ja: [
            '永続 Entity ID による意味付き Diff：図形生成時に ULID ベースの不変 ID を発行し、座標移動や属性変更でも ID を維持。線幅変更・文字バウンディングボックス重なり・用紙外はみ出しまで検知して SVG 重ね表示でレビューできます。',
            'Fail-closed な正本更新：GUI と AI 編集の双方が共通トランザクションとリビジョン検査を通過します。OS の atomic exchange でファイルを置換し、競合やクラッシュ時は候補バイト列を .cad-recovery に保全して正本破損を防ぎます。',
            '画面色と印刷色の分離・フォント埋め込み：Jw_cad（JWW v600）の画面表示パレット（SVG 用）と印刷パレット（PDF 用・物理線幅）を両方保持し、日本語 PDF 出力では M+ 1p フォントを決定論的にサブセット化して埋め込んでいます。',
          ],
          en: [
            'Stable entity IDs for semantic visual diffs: tracks additions, deletions, stroke-width changes, text bounding-box collisions, and out-of-sheet entities.',
            'Atomic, fail-closed transactions: both GUI and AI edits pass through revision checks and OS atomic file exchange, preserving recovery bytes on conflict.',
            'Dual screen/print palettes & deterministic Japanese PDF subsetting (CIDFontType2 + ToUnicode map).',
          ],
        },
      },
      {
        heading: { ja: '04 / JWW 境界コーデックの制約と誠実な扱い', en: '04 / Honest JWW Interop Constraints' },
        bullets: {
          ja: [
            'JWW は正本ではなく「境界入出力形式」として扱い、外部 CAD プロセスに依存しない自前 Rust コーデックで読み書きします。',
            '未編集プロジェクトの preserve export は原本を byte-exact で返し、編集後はハッシュ検証済み sidecar が欠損・改変していたら fail-closed で停止します（--strict 指定時は近似や文字置換も拒否）。',
            '任意の編集を挟んだ JWW 再インポートでの完全無劣化往復や Entity ID 維持は保証しないことを仕様として明記しています。',
          ],
          en: [
            'Treats JWW strictly as an import/export boundary via a standalone Rust codec with no external CAD process dependency.',
            'Returns byte-exact output for unedited preserve exports and fails closed if sidecar hashes mismatch (--strict rejects lossy approximations).',
            'Explicitly documents that arbitrary edit → JWW export → re-import roundtrips do not guarantee lossless entity ID preservation.',
          ],
        },
      },
    ],
    links: [
      { label: { ja: 'GitHub リポジトリ', en: 'GitHub Repository' }, href: 'https://github.com/humandebri/CAD', primary: true },
    ],
  },
};

export const stackRows: StackRow[] = [
  {
    label: { ja: '言語', en: 'Languages' },
    items: ['TypeScript', 'Rust', 'Python', 'SQL', 'Swift'],
  },
  {
    label: { ja: 'Web / エッジ', en: 'Web / Edge' },
    items: ['React', 'Next.js', 'TanStack Start', 'Astro', 'Hono', 'Tailwind CSS', 'Cloudflare Workers / D1 / R2', 'MapLibre'],
  },
  {
    label: { ja: 'DB / システム基盤', en: 'Systems / Data' },
    items: ['PostgreSQL (Supabase)', 'SQLite (Custom VFS)', 'AWS (EC2)', 'WebAssembly', 'Durable Objects', 'QuickJS', 'GitHub Actions'],
  },
  {
    label: { ja: 'AI / 検証ツール', en: 'AI / Verify' },
    items: ['Remote MCP', 'RAG / Structured VFS', 'AI Agent Tooling', 'Quantized LLM Inference', 'Z3 / cvc5', 'Quint', 'Verus', 'Kani', 'Lean 4'],
  },
];
