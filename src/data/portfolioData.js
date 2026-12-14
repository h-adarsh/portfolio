export const personalInfo = {
  name: "Adarsh Singh",
  monogram: "/adarsh",
  role: "Software & Application Security Engineer",
  tagline: "Autonomous AI agents, human-in-the-loop security architectures, and resilient systems.",
  location: "Kolkata, India",
  status: {
    available: true,
    text: "Software Developer Intern in InfoSec Dept @ Titan (Jan – Aug 2026)",
  },
  bio: [
    "Hi, I'm Adarsh. I build software that connects application security, robust backend infrastructure, and modern AI. I'm drawn to first-principles thinking, clean abstractions, and systems that hold up reliably under pressure.",
  ],
  humanSide: [
    "To counterbalance the intensity of screen time, I'm an avid runner and committed to physical fitness. Whether it's pushing through an early morning run or lifting, staying physically challenged fuels the clarity, discipline, and endurance I bring back to the craft of engineering.",
    "Outside of production systems, I enjoy breaking down complex distributed systems papers, tinkering with Linux environments, and keeping a small desk pile of everyday curiosities.",
  ],
  quote: {
    text: "Security is always excessive until it's not enough.",
    author: "Robbie Sinclair",
  },
  email: "adarsh042021@outlook.com",
  phone: "+91 7439473588",
  github: "https://github.com/h-adarsh",
  linkedin: "https://www.linkedin.com/in/h-adarsh/",
  x: "https://x.com/adarsh02_",
  leetcode: "https://leetcode.com/u/h-adarsh/",
  resumeUrl: "/adarsh_cv.pdf",
  certificateUrl: "/titan_internship_certificate.pdf",
  certificateImage: "/titan_internship_certificate.png",
};

export const experiences = [
  {
    role: "Software Developer Intern in InfoSec Dept",
    company: "Titan Company Limited",
    location: "Bengaluru, India",
    period: "12 Jan 2026 – 10 Aug 2026",
    duration: "7 months",
    hasCertificate: true,
    certificateUrl: "/titan_internship_certificate.pdf",
    certificateImage: "/titan_internship_certificate.png",
    tech: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MySQL",
      "BullMQ",
      "Puppeteer",
      "Playwright",
      "TanStack Virtual",
      "Zod",
      "Zustand",
    ],
    achievements: [
      {
        slug: "waf-automation",
        title: "WAF Request Automation Tool",
        date: "Feb 2026",
        description:
          "Cut first-run compliance cycles across **170+ WAF-protected domains** from **3–4 hours to 45–60 minutes**. Built a headless Playwright/Node.js automation engine with saved SSO session reuse, dynamic virtualized dropdown discovery, idempotent retry safety, and CSV audit logging (run 2x/month).",
        techStack: ["Node.js", "Playwright", "JavaScript", "CSV Logging"],
        caseStudy: {
          subtitle: "Browser Automation · Titan Company Limited (InfoSec Dept)",
          isEnterprise: true,
          overview:
            "Security analysts had to manually step through 170+ domains in the WAF portal to download reports, trigger SwyftComply requests, and re-check fixes 72 hours later. This headless Playwright/Node.js tool automates the entire cycle, cutting first-run compliance time from **3–4 hours to 45–60 minutes**.",
          metrics: [
            { label: "Coverage", value: "170+ WAF Domains" },
            { label: "Time Saved", value: "3–4h → 45–60m" },
            { label: "Cadence", value: "2x / Month" },
          ],
          architectureSummary:
            "Headless Playwright/Node.js runner that reuses saved SSO session state, dynamically scrolls and discovers every domain in the virtualized dropdown, executes first-run or 72-hour delta workflows, and appends every outcome to a persistent CSV audit log.",
          diagramPlaceholder: {
            title: "WAF Request Automation Execution Flow",
            suggestedFile: "/diagrams/waf-automation-architecture.svg",
            notes: "Saved SSO Session → Playwright Headless Runner → Virtualized Dropdown Discovery (170+ Domains) → Report Download / SwyftComply Trigger → CSV Audit Log.",
          },
          highlights: [
            "**First run:** Autonomously downloads each domain's report, starts the SwyftComply request, and advances to the next domain.",
            "**Follow-up run (72 hours later):** Re-downloads reports for delta comparison against the initial baseline to confirm fixes.",
            "**Session persistence:** Reuses saved single sign-on (SSO) session state, avoiding per-domain re-authentication.",
            "**Dynamic dropdown discovery:** Reads every domain from the portal's virtualized dropdown, which loads only a few items at a time.",
            "**Idempotent & safe:** Automatically detects and skips domains that are already requested or unsupported for safe re-runs.",
            "**Audit traceability:** Writes every execution outcome to a persistent CSV log for post-run verification.",
          ],
        },
      },
      {
        slug: "vapt-portal",
        title: "VAPT Assessment Portal",
        date: "May 2026",
        description:
          "Cut vulnerability report creation across web, mobile, and API assessments from **3–4 hours to 30–60 minutes** per report using an analyst-approved internal LLM gateway for CVSS/CWE suggestions, **BullMQ** background processing, and Puppeteer PDF export.",
        techStack: ["React", "TypeScript", "Node.js", "Express", "MySQL", "BullMQ", "Puppeteer", "Zod"],
        caseStudy: {
          subtitle: "Enterprise Security Reporting · Titan Company Limited (InfoSec Dept)",
          isEnterprise: true,
          overview:
            "VAPT reports were previously written by hand in Word with inconsistent formatting and manual CVSS/CWE scoring. This full-stack portal integrates with Titan's approved internal AI gateway and BullMQ background processing, cutting report creation from **3–4 hours to 30–60 minutes**.",
          metrics: [
            { label: "Report Time", value: "3–4h → 30–60m" },
            { label: "Scope", value: "Web, Mobile & API" },
            { label: "AI Routing", value: "Internal Gateway Only" },
          ],
          architectureSummary:
            "Full-stack React/TypeScript frontend and Express/MySQL backend integrating with Titan's internal AI gateway for structured finding suggestions, BullMQ background jobs, human-in-the-loop review with severity locking, and Puppeteer-based branded PDF generation.",
          diagramPlaceholder: {
            title: "VAPT Portal Human-in-the-Loop & PDF Export Architecture",
            suggestedFile: "/diagrams/vapt-portal-architecture.svg",
            notes: "Tester Notes + PoC Screenshots → Express API (Zod + BullMQ) → Internal Approved AI Gateway → Analyst Review & Severity Lock → MySQL → Puppeteer Branded PDF.",
          },
          highlights: [
            "**Internal AI Gateway:** All AI calls go through the company's approved AI gateway, so prompts and screenshots are not sent to outside AI services directly.",
            "**Structured Vulnerability Scoring:** Suggests CVSS and CWSS scores, CWE ID, severity, impact, remediation, and references fitted to the assessment type.",
            "**Multimodal PoC Input:** Reads PoC screenshots (Burp Suite, terminal, browser) as input.",
            "**Human-in-the-Loop Review:** Analysts review, edit, and approve every AI field before it is final.",
            "**Evidence Reuse:** PoC evidence is saved with each finding so it can be reused when the fix is revalidated.",
            "**Severity Locking:** Testers can lock a severity so later AI calls don't change it.",
            "**Branded PDF Export:** Exports a branded PDF report with the evidence included via Puppeteer.",
            "**Graceful Fallback:** If the AI service is down, testers fill fields by hand and the report still saves.",
          ],
        },
      },
      {
        slug: "data-diffing-dashboard",
        title: "Large-Scale Data Diffing Dashboard",
        date: "Mar 2026",
        description:
          "Replaced manual Excel comparisons by engineering a virtualized React/Node dashboard classifying **396,000+ AWS Inspector findings** into New, Common, and Resolved states. Resolved scientific notation account ID collisions, generated in-memory per-account Excel reports, and automated email delivery via Microsoft Graph API.",
        techStack: [
          "React",
          "TypeScript",
          "Node.js",
          "Express",
          "Zustand",
          "TanStack Virtual",
          "TanStack Table",
          "SheetJS",
          "Microsoft Graph API",
          "Azure AD",
        ],
        caseStudy: {
          subtitle: "Cloud Security Intelligence · Titan Company Limited (InfoSec Dept)",
          isEnterprise: true,
          overview:
            "AWS Inspector exports contain hundreds of thousands of rows with no diff history, making manual reporting to cloud account owners slow and error-prone. This virtualized React/Node.js dashboard classifies **396,000+ findings** into New, Common, and Resolved states and automates per-account Excel delivery.",
          metrics: [
            { label: "Scale", value: "396,000+ Findings" },
            { label: "Diff States", value: "New · Common · Resolved" },
            { label: "Delivery", value: "Microsoft Graph API" },
          ],
          architectureSummary:
            "Virtualized React/TanStack Table UI paired with a Node.js/Express processing pipeline that parses previous and current Inspector exports with exact string account-ID preservation, generates per-account Excel workbooks in memory via SheetJS, and dispatches them via Microsoft Graph API.",
          diagramPlaceholder: {
            title: "AWS Inspector Diffing & Automated Dispatch Pipeline",
            suggestedFile: "/diagrams/data-diffing-dashboard-architecture.svg",
            notes: "Previous & Current AWS Inspector Scans → Account-ID Safe Parser → New/Common/Resolved Classifier → TanStack Virtual UI + SheetJS In-Memory Workbooks → Microsoft Graph API Dispatch.",
          },
          highlights: [
            "**Virtualized Rendering (TanStack Virtual):** Draws only visible rows so **396,000+ rows** stay fluid and responsive in the browser.",
            "**Scientific Notation Bug Fix:** Fixed a critical parsing bug where two AWS account IDs shown in scientific notation appeared identical and merged, which previously hid one account's findings.",
            "**In-Memory Excel & Email Automation:** Generates per-account Excel reports via SheetJS and emails them to account owners via **Microsoft Graph API** (tested end-to-end).",
            "**Dispatch Audit Log:** Maintains a comprehensive session log of all dispatched reports.",
          ],
        },
      },
    ],
  },
];

export const flagshipProject = {
  slug: "cyberwallah",
  title: "Cyberwallah",
  subtitle: "Interactive Cybersecurity & Networking Learning Platform",
  liveLabel: "Live at cyberwallah.in",
  liveUrl: "https://cyberwallah.in",
  summary: [
    "Built and deployed a static-exported Next.js learning platform on Cloudflare Pages covering **249+ cybersecurity terms**, real-world breach case studies, OWASP Top 10 guides, and structured computer networking modules (HTTP/3, QUIC, TLS, TCP, Wireshark) with interactive browser labs.",
    "Engineered automated sitemap generation and structured JSON-LD schema (`DefinedTerm`, `TechArticle`, `WebSite`) across **350+ static routes** for search engine indexing.",
  ],
  techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Cloudflare Pages", "JSON-LD SEO"],
  caseStudy: {
    date: "2026",
    role: "Creator & Sole Engineer",
    problemConstraints: [
      "Most cybersecurity and networking study material is either locked behind paywalls, fragmented across outdated blog posts, or lacks interactive mental models for protocols like HTTP/3, QUIC, TLS handshakes, and TCP congestion control.",
      "Operating a content-heavy educational platform with 350+ pages required near-zero hosting cost, sub-50ms global TTFB, and strict technical SEO compliance without maintaining a stateful backend or database.",
    ],
    architectureSummary:
      "Static-exported Next.js App Router bundle deployed to Cloudflare Pages edge CDN, with build-time content compilation, automated XML sitemap generation, and per-route JSON-LD structured data injection.",
    diagramPlaceholder: {
      title: "Cyberwallah Static Edge & Interactive Lab Architecture",
      suggestedFile: "/diagrams/cyberwallah-architecture.svg",
      notes: "Build-time MDX/data compilation → Next.js static export (350+ routes) → Cloudflare Pages Edge CDN + client-side interactive protocol labs.",
    },
    tradeoffs: [
      {
        decision: "Next.js Static Export (`output: 'export'`) over SSR/ISR",
        rationale:
          "Eliminates server cold starts and edge compute costs on Cloudflare Pages while guaranteeing instant cacheable HTML across 350+ routes. Trade-off: interactive labs must run 100% client-side in the browser.",
      },
      {
        decision: "Build-time JSON-LD & Sitemap Generation",
        rationale:
          "Generating `DefinedTerm`, `TechArticle`, and `WebSite` schemas deterministically from typed content modules prevents schema drift across 249+ glossary entries and ensures consistent rich-result indexing.",
      },
      {
        decision: "Client-side Interactive Protocol Labs",
        rationale:
          "Packet-level visualizations and OWASP sandbox walkthroughs execute deterministically in browser memory without risking server-side SSRF or sandbox escape.",
      },
    ],
  },
};

export const education = [
  {
    degree: "B.Tech in Computer Science and Engineering (Minor in Cyber Security)",
    institution: "Lovely Professional University",
    location: "Phagwara, Punjab",
    period: "Aug 2022 – Jul 2026",
  },
];

export const projects = [
  {
    id: "adarshclaw",
    slug: "adarshclaw",
    hasCaseStudy: true,
    title: "Adarshclaw",
    categoryLabel: "Autonomous AI Agent",
    date: "Oct 2026",
    summary:
      "Terminal-based human-in-the-loop AI coding assistant with **network-disabled Docker container sandboxing**, Telegram remote control, and a secondary verification agent for prompt-injection auditing.",
    techStack: ["TypeScript", "Node.js", "Bun", "Vercel AI SDK", "Docker"],
    github: "https://github.com/h-adarsh/adarshclaw",
    caseStudy: {
      subtitle: "Human-in-the-loop AI coding assistant with container isolation",
      overview:
        "Autonomous AI coding agents risk executing untrusted shell commands or destructive file mutations directly on the host machine. Adarshclaw isolates all execution inside network-disabled Docker containers with cryptographic diff snapshots, a secondary audit agent, and human approval gates.",
      metrics: [
        { label: "Sandbox Isolation", value: "Network-Disabled Docker" },
        { label: "Audit Layer", value: "Dual-Agent Verification" },
        { label: "Runtime Guard", value: "10-Min Task Lock" },
      ],
      architectureSummary:
        "Host orchestrator routes untrusted tool and shell execution into ephemeral, network-disabled Docker containers (`oven/bun:1`) with dropped Linux capabilities, paired with a secondary verification agent that audits staged diffs.",
      diagramPlaceholder: {
        title: "Adarshclaw Sandboxed Execution & Dual-Agent Audit Flow",
        suggestedFile: "/diagrams/adarshclaw-architecture.svg",
        notes: "User / Telegram Trigger → Host Orchestrator → Network-Disabled Docker Sandbox (`oven/bun:1`, dropped caps) → Diff Snapshot → Secondary Audit Agent → Human Approval Gate.",
      },
      highlights: [
        "**Container Sandboxing:** Routes AI shell execution into ephemeral, network-disabled Docker containers (`oven/bun:1`) with dropped Linux capabilities, preventing data exfiltration or lateral movement.",
        "**Dual-Agent Prompt-Injection Audit:** A secondary verification agent inspects post-execution diff snapshots for suspicious mutations before presenting changes for human approval.",
        "**Remote Control & Runtime Locks:** Supports Telegram remote approvals paired with strict tool isolation policies and 10-minute task runtime locks.",
      ],
    },
  },
  {
    id: "atrium",
    slug: "atrium",
    hasCaseStudy: true,
    title: "Atrium",
    categoryLabel: "Full-Stack Web App / PropTech",
    date: "Nov 2026",
    summary:
      "Multi-tenant apartment & society management platform featuring **tenant-scoped isolation**, automated area pro-rated billing, duplicate UTR payment validation, and programmatic PDFKit receipts.",
    techStack: ["React 19", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "Docker"],
    github: "https://github.com/h-adarsh/atrium",
    caseStudy: {
      subtitle: "Security-first multi-tenant residential society & financial ledger platform",
      overview:
        "Residential societies often rely on chaotic WhatsApp groups and spreadsheets for dues tracking, exposing neighbor financial records and causing duplicate UPI reconciliations. Atrium replaces manual coordination with tenant-scoped PostgreSQL isolation, area pro-rated billing, duplicate UTR protection, and programmatic PDFKit receipts.",
      metrics: [
        { label: "Multi-Tenancy", value: "Tenant-Scoped Isolation" },
        { label: "Payment Integrity", value: "Unique UTR (HTTP 409)" },
        { label: "Receipts", value: "Tamper-Proof PDFKit" },
      ],
      architectureSummary:
        "Multi-tenant Express/PostgreSQL API enforcing tenant-scoped Prisma queries, server-side approval middleware (`requireApprovedUser`), unique UTR constraints, and programmatic PDFKit receipt generation.",
      diagramPlaceholder: {
        title: "Atrium Multi-Tenant Isolation & Payment Reconciliation Pipeline",
        suggestedFile: "/diagrams/atrium-architecture.svg",
        notes: "React 19 Client → Express API + `requireApprovedUser` RBAC Gate → Tenant-Scoped PostgreSQL (Prisma) with `@unique` UTR Constraint → PDFKit Receipt Engine.",
      },
      highlights: [
        "**Multi-Tenant Database Isolation:** Hosts distinct residential societies (e.g., Royal Orchid, Greenwoods Enclave) within an isolated PostgreSQL schema, eliminating Cross-Society IDOR.",
        "**1-Click Society Onboarding:** Enables RWA committees to configure new residential complexes in seconds with custom floor/unit matrices, shared amenities, and fee formulas.",
        "**Server-Side Registration Gate:** Locks self-registration to `Role.RESIDENT` and enforces `requireApprovedUser` middleware (HTTP 403) until 1-click admin approval.",
        "**Area Pro-Rated Billing & Duplicate UTR Protection:** Enforces PostgreSQL unique constraints (`Payment.utrNumber @unique`) and controller-level conflict checks returning HTTP 409 Conflict.",
        "**End-to-End UPI Payment Lifecycle:** Supports proof screenshot uploads, admin rejection with mandatory feedback, resident resubmission, and auto-generated tamper-proof PDF receipts via PDFKit.",
        "**End-to-End Maintenance Ticketing:** Tracks issue workflows (`OPEN → ASSIGNED → IN_PROGRESS → RESOLVED`) with staff assignment, technician dispatch, and WhatsApp community broadcast notices.",
        "**Itemized Common Expense Ledger:** Provides financial transparency for shared building expenses (water tankers, lift AMC, electrical repairs).",
      ],
    },
  },
  {
    id: "youtube-roast",
    slug: "youtube-roast",
    hasCaseStudy: true,
    title: "YouTube Roast",
    categoryLabel: "AI Engineering & Security",
    date: "Oct 2026",
    summary:
      "Production AI web app analyzing YouTube watch habits and sub-60s Shorts traps to deterministically compute a **Brainrot Score (0–100)** and generate fact-grounded roasts via **Gemini 2.5 Flash**, with **AES-256-GCM** ephemeral tokens and instant OAuth revocation.",
    techStack: ["Next.js 16", "TypeScript", "Google Gemini 2.5", "YouTube Data API v3", "Tailwind CSS", "OAuth 2.0 (PKCE)", "AES-256-GCM", "Zod"],
    github: "https://github.com/h-adarsh/youtube-roast",
    liveUrl: "https://youtuberoast.vercel.app/",
    caseStudy: {
      subtitle: "Privacy-hardened AI attention-span teardown & deterministic scoring engine",
      overview:
        "Users distrust third-party AI tools with their personal Google accounts due to persistent data storage and token leakage risks, while LLMs hallucinate quantitative scores. YouTube Roast pairs OAuth 2.0 PKCE and ephemeral AES-256-GCM cookies with instant token revocation (<5s) and a deterministic Brainrot Score (0–100) engine.",
      metrics: [
        { label: "Scoring Engine", value: "100% Deterministic" },
        { label: "Token Revocation", value: "< 5s Post-Ingest" },
        { label: "DB Video Footprint", value: "Zero Storage" },
      ],
      architectureSummary:
        "Next.js 16 application pairing Google OAuth 2.0 (PKCE) and ephemeral AES-256-GCM encrypted cookies with a deterministic mathematical scoring engine, prompt-injection sanitization, and Zod-validated Gemini 2.5 Flash humor generation.",
      diagramPlaceholder: {
        title: "YouTube Roast Privacy-First OAuth & Deterministic Scoring Flow",
        suggestedFile: "/diagrams/youtube-roast-architecture.svg",
        notes: "Google OAuth 2.0 (PKCE) → AES-256-GCM Ephemeral Cookie → YouTube Data API v3 Ingest → Instant Token Revocation (<5s) → Deterministic Scorer (0–100) + Sanitized Gemini 2.5 Flash Prompt.",
      },
      highlights: [
        "**Privacy-First Google OAuth 2.0 (PKCE):** Uses minimal read-only scope, AES-256-GCM cookie encryption, and immediate Google token revocation within 5 seconds of ingest with zero persistent video storage.",
        "**Deterministic Brainrot Scoring (0–100):** Computes scores mathematically from Shorts (<60s) ratios, educational vs. entertainment distributions, and binge concentration—eliminating LLM hallucination in quantitative scoring.",
        "**Prompt-Injection Sanitization:** Defense-in-depth sanitization neutralizing prompt injection attacks from untrusted external YouTube video titles and playlist names before passing context to Gemini 2.5 Flash.",
        "**Dual Humor Engines & Zod Validation:** Supports contemporary internet English slang and authentic colloquial Hinglish (Desi Mode) across 3 adjustable severity tiers (Mild, Savage, Nuclear) validated against strict Zod schemas.",
        "**Interactive Modes & Ghost Fallback:** Includes Friend Duel mode (`/duel`), Dopamine Prescription Rx clinical diagnosis, client-side canvas share card exports (`html-to-image`), and Ghost Mode fallback for private YouTube accounts.",
      ],
    },
  },
  {
    id: "nyota",
    slug: "nyota",
    hasCaseStudy: true,
    title: "Nyota",
    categoryLabel: "Full-Stack Web App / EventTech",
    date: "Nov 2026",
    summary:
      "Mobile-first multi-event RSVP & headcount platform for Indian family functions, collecting per-function RSVPs via **128-bit cryptographic capability URLs**, **Veg/Non-Veg** dietary splits, and transaction-locked venue door check-in.",
    techStack: ["React 18", "TypeScript", "Node.js 22", "Express", "MySQL 8.0", "Drizzle ORM", "Tailwind CSS", "Argon2", "Zod", "Docker"],
    github: "https://github.com/h-adarsh/nyota-multi-event-rsvp-and-headcount-web-platform",
    caseStudy: {
      subtitle: "Security-first, multi-event RSVP & venue gate check-in platform",
      overview:
        "Indian family functions span multiple events with fluctuating guest lists, leaving hosts and caterers relying on chaotic WhatsApp groups and guesswork. Nyota delivers passwordless 128-bit capability URLs, exact Veg/Non-Veg caterer exports, and transaction-locked venue gate check-in.",
      metrics: [
        { label: "Guest Friction", value: "< 30s (No Login)" },
        { label: "Check-In Safety", value: "SELECT ... FOR UPDATE" },
        { label: "Auth Hardening", value: "Argon2id + SHA-256" },
      ],
      architectureSummary:
        "Multi-tenant React/Express/MySQL platform using 128-bit cryptographic capability URLs for passwordless guest RSVPs, per-event IANA timezones, and row-level locking (`SELECT ... FOR UPDATE`) for concurrent gate check-ins.",
      diagramPlaceholder: {
        title: "Nyota Multi-Tenant RSVP & Concurrency-Safe Gate Check-in",
        suggestedFile: "/diagrams/nyota-architecture.svg",
        notes: "128-bit Capability URL → Passwordless Guest RSVP → MySQL 8.0 (`SELECT ... FOR UPDATE` + Client UUID Idempotency) → Per-Function Caterer CSV Export.",
      },
      highlights: [
        "**Cross-Tenant IDOR Prevention:** Enforces strict multi-tenant data isolation on all database queries (`WHERE wedding.planner_id = session.planner_id`) across event planners.",
        "**128-Bit Cryptographic Capability URLs:** Generates passwordless invite links (`crypto.randomBytes(16)`) allowing guests to RSVP in under 30s with zero accounts, passwords, or app installs.",
        "**1-Tap WhatsApp Invitation Distribution:** Integrates automated Indian (`+91`) phone normalization and native contact picker fallback for unlisted numbers.",
        "**Per-Event IANA Timezone Architecture:** Defaults to `Asia/Kolkata` so NRI guests abroad (US, UK, UAE) see local venue wall-clock times rather than their device offsets.",
        "**Concurrency-Safe Gate Check-In:** Implements high-tempo venue gate check-in (≥48px touch targets) with row-level locks (`SELECT ... FOR UPDATE`) in atomic transactions and client UUID idempotency keys to eliminate race conditions and duplicate walk-ins.",
        "**Hardened Auth & CSP Posture:** Uses Argon2id password hashing, SHA-256 session token hashing at rest, `HttpOnly SameSite=Strict` cookies, CSP (`frame-ancestors none`), and CSV formula injection sanitization.",
        "**Per-Function Caterer CSV Export:** Generates exact Veg/Non-Veg headcount tallies, configurable planning buffers (e.g., 50% of Maybe), and stale RSVP detection.",
      ],
    },
  },
  {
    id: "sniply",
    slug: "sniply",
    hasCaseStudy: true,
    title: "Snip.ly",
    categoryLabel: "Serverless & Edge Architecture",
    date: "Oct 2026",
    summary:
      "Serverless, globally distributed URL shortener and link analytics platform built on Cloudflare edge infrastructure with **sub-50ms redirects**, JWT authentication, and active **SSRF protection**.",
    techStack: ["React", "Vite", "Tailwind CSS", "Cloudflare Workers", "D1 SQLite"],
    github: "https://github.com/h-adarsh/snip.ly",
    liveUrl: "https://snip-ly.pages.dev/",
    caseStudy: {
      subtitle: "Edge-distributed URL shortener & OpenGraph analytics on Cloudflare Workers",
      overview:
        "Centralized URL shorteners suffer from regional latency bottlenecks and SSRF exposure when scraping external metadata. Snip.ly runs globally on Cloudflare Workers and D1 SQLite with sub-50ms redirects and strict RFC 1918 SSRF filtering.",
      metrics: [
        { label: "Redirect Latency", value: "< 50ms Global" },
        { label: "Cold Starts", value: "Zero (Edge)" },
        { label: "SSRF Defense", value: "RFC 1918 Blocked" },
      ],
      architectureSummary:
        "Serverless REST API running on Cloudflare Workers backed by Cloudflare D1 (distributed SQLite) for O(1) short-ID lookups, edge JWT auth via `jose`, and pre-flight SSRF IP filtering.",
      diagramPlaceholder: {
        title: "Snip.ly Cloudflare Edge Redirect & SSRF Defense",
        suggestedFile: "/diagrams/sniply-architecture.svg",
        notes: "React SPA (Cloudflare Pages) → Cloudflare Workers Edge API → SSRF IP Filter → Cloudflare D1 (SQLite) O(1) Lookup + Atomic Click Increment.",
      },
      highlights: [
        "**Edge O(1) Lookups:** Serverless REST API on Cloudflare Workers backed by Cloudflare D1 (SQLite) indexing short IDs for instant redirects and atomic click increments.",
        "**Active SSRF Protection:** Sanitizes URLs and blocks localhost, loopback, and RFC 1918 private IPv4/IPv6 ranges before edge execution.",
        "**Non-Blocking Metadata Scraper:** Asynchronous OpenGraph and Twitter card scraper with abort timeouts so Worker threads never stall.",
        "**Edge JWT Dashboard:** Responsive React dashboard authenticated via edge-compatible `jose` JWTs with real-time click analytics.",
      ],
    },
  },
  {
    id: "arcane-pass",
    slug: "arcane-pass",
    hasCaseStudy: true,
    title: "ArcanePass",
    categoryLabel: "Developer Tool / Security",
    date: "Oct 2026",
    summary:
      "Zero-storage deterministic CLI password generator engineered to derive reproducible, **high-entropy cryptographic passwords** without a database or cloud vault exposure.",
    techStack: ["Node.js", "Node Crypto (SHA-256)", "Commander.js"],
    github: "https://github.com/h-adarsh/arcane-pass-cli",
    caseStudy: {
      subtitle: "Stateless deterministic password generator CLI with zero-storage attack surface",
      overview:
        "Centralized password vaults remain high-value targets for data exfiltration and vendor lock-in. ArcanePass eliminates persistent storage entirely by deriving reproducible, high-entropy passwords on demand using deterministic SHA-256 key derivation.",
      metrics: [
        { label: "Vault Storage", value: "Zero Persistence" },
        { label: "Key Derivation", value: "SHA-256 (8–64 chars)" },
        { label: "Leak Defense", value: "Masked TTY + Pipe" },
      ],
      architectureSummary:
        "Stateless Node.js CLI deriving deterministic high-entropy passwords on demand from a master secret and service identifier using SHA-256 hex-chunk normalization, masked TTY stdin, and direct clipboard piping.",
      diagramPlaceholder: {
        title: "ArcanePass Stateless Key Derivation & Terminal Hardening",
        suggestedFile: "/diagrams/arcane-pass-architecture.svg",
        notes: "Masked TTY Stdin + Service Identifier → SHA-256 Key Derivation → 16-bit Hex-Chunk Normalization → Entropy Check → Direct Clipboard Pipe (Zero Disk State).",
      },
      highlights: [
        "**Deterministic Key Derivation:** Uses SHA-256 hashing and 16-bit hex-chunk normalization to map inputs into configurable character spaces (8–64 characters).",
        "**Terminal Leak Defenses:** Features masked TTY stdin capture, automated shell history scrubbing, and direct-to-clipboard memory piping.",
        "**Entropy Validation:** Runs heuristic password strength scoring evaluating character diversity and entropy thresholds prior to output.",
      ],
    },
  },
  {
    id: "edtech-crm",
    slug: "edtech-crm",
    hasCaseStudy: true,
    title: "EduConnect",
    categoryLabel: "Full-Stack CRM / SaaS",
    date: "Oct 2026",
    summary:
      "Full-stack EdTech CRM & inquiry management portal with **custom JWT authentication built from scratch**, parameterized SQL search, multi-criteria filtering, and status lifecycle tracking.",
    techStack: ["React 18", "Vite", "Node.js", "Express", "Supabase (PostgreSQL)", "JWT", "bcryptjs", "Tailwind CSS", "Zod", "Helmet", "Vitest"],
    github: "https://github.com/h-adarsh/edtech-crm-inquiry-system",
    caseStudy: {
      subtitle: "Full-stack EdTech CRM with custom JWT auth and hardened inquiry pipeline",
      overview:
        "Educational institutions lose prospective admissions inquiries across scattered emails and spreadsheets with zero status visibility. EduConnect unifies public inquiry intake and staff lifecycle management behind custom-built JWT auth and parameterized PostgreSQL search.",
      metrics: [
        { label: "Auth Implementation", value: "Custom JWT + bcryptjs" },
        { label: "Live Search", value: "300ms Debounced SQL" },
        { label: "Rate Limiting", value: "10 Login / 20 Submit" },
      ],
      architectureSummary:
        "React 18 frontend on Vercel communicating with a hardened Express/PostgreSQL API on Render featuring custom `bcryptjs` + `jsonwebtoken` auth, parameterized SQL queries, Helmet headers, and dual rate limiting.",
      diagramPlaceholder: {
        title: "EduConnect Custom JWT & Inquiry Pipeline Architecture",
        suggestedFile: "/diagrams/educonnect-architecture.svg",
        notes: "Public Inquiry Form + Admin Dashboard (Vercel) → Express API (Helmet + Dual Rate Limiter + Custom JWT `requireAuth`) → Parameterized PostgreSQL Queries (Supabase).",
      },
      highlights: [
        "**Custom JWT Authentication:** Built from scratch using `bcryptjs` password hashing and `jsonwebtoken` signing/verification with a `requireAuth` Bearer middleware—no Supabase Auth or third-party auth SDK.",
        "**SQL Injection Defense:** Enforces parameterized SQL queries (`$1`, `$2`) across all dynamic filters and search endpoints, with bound parameters for `ILIKE` search wildcards.",
        "**Multi-Criteria Filtering & Debounced Search:** Combines compounding filters (Category + User Type + Search term) with 300ms debounced live search matching candidate name or phone number.",
        "**API Hardening & Dual Rate Limiting:** Secures endpoints with Helmet HTTP headers, explicit CORS origin whitelisting, and dual rate limiting (10 login attempts / 15 min, 20 submissions / 15 min) to prevent brute-force and spam.",
        "**Anti-Enumeration Auth Responses:** Returns identical generic error messages for unknown emails and wrong passwords to eliminate user enumeration attack vectors.",
      ],
    },
  },
];

export const certifications = [
  {
    title: "Oracle Cloud Infrastructure 2025 Certified Developer Professional",
    issuer: "Oracle",
    date: "Sep 2025",
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=D46BCF46E94E211952251EAF8445DE1B0F5F18A7B2D95C11FE8F95B999E285A8",
  },
  {
    title: "Agentic AI Certified Foundations Associate",
    issuer: "Oracle",
    date: "Nov 2026",
    url: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=32341B69FB7EA384F4992D506B0D09674E02358FC163E04A6A9A89D7F21D0816",
  },
  {
    title: "Claude Code in Action",
    issuer: "Anthropic",
    date: "Apr 2026",
    url: "https://verify.skilljar.com/c/iunfncmqju2g",
  },
];

export const techKit = [
  {
    category: "Core Languages",
    items: ["TypeScript", "JavaScript", "Python", "C++", "C", "Java", "SQL"],
  },
  {
    category: "Frontend & Backend",
    items: ["React", "Next.js", "Tailwind CSS", "Vite", "Node.js", "Express.js", "FastAPI"],
  },
  {
    category: "AI & Application Engineering",
    items: [
      "Google Gemini API",
      "Vercel AI SDK",
      "LLM Integration",
      "Prompt Engineering",
      "Human-in-the-Loop AI",
      "AI Application Development",
    ],
  },
  {
    category: "Security Engineering",
    items: [
      "Application Security (AppSec)",
      "Vulnerability Assessment & Penetration Testing (VAPT)",
      "OAuth 2.0 & PKCE",
      "AES-256-GCM",
      "Prompt Injection Defense",
      "SSRF Protection",
      "Docker Sandboxing",
      "WAF Automation",
    ],
  },
  {
    category: "Databases & Infrastructure",
    items: ["PostgreSQL", "MySQL", "SQLAlchemy", "Prisma ORM", "Alembic", "Docker", "Linux"],
  },
  {
    category: "Cloud & Deployment",
    items: ["AWS", "Oracle Cloud Infrastructure (OCI)", "Vercel", "Cloudflare Workers", "Cloudflare D1", "Git & GitHub"],
  },
];

export const writings = [
  {
    id: "proxies-loadbalancers",
    title: "Proxies and Load Balancers: What's the Difference?",
    readTime: "4 min read",
    date: "Feb 2026",
    summary: "How large scale services handle massive traffic while keeping data secure: forward proxy for clients, reverse proxy for origins, and load balancers for resilience.",
    content: `Ever wondered how large websites handle massive traffic and keep your data secure at the same time? The answer lies in three distinct infrastructure layers: forward proxy, reverse proxy, and load balancer.

### Forward Proxy (Protecting Clients)
A forward proxy sits between your internal device and the external internet. Requests pass through this layer before reaching any external website. Security teams use it to enforce corporate access policies, inspect outbound traffic for data leakage, block malicious domains, and cache frequently fetched content.

### Reverse Proxy (Protecting Servers)
A reverse proxy works from the other side: it sits in front of backend server fleets and intercepts incoming traffic. Instead of exposing individual services or internal IP addresses directly to the open web, all traffic hits the reverse proxy first. This layer handles:
- SSL/TLS termination and certificate renewal
- DDoS rate-limiting and WAF inspection
- Intelligent URL rewrite and path-based routing
- Edge caching of static responses

### Load Balancing (Ensuring Resilience)
Load balancers distribute traffic across multiple healthy servers to prevent hotspots and failovers. Cloud load balancers balance global ingress, while internal reverse proxies handle granular routing based on headers, cookies, or session affinity.

In short: Forward proxies shield clients; reverse proxies protect infrastructure; load balancers keep systems resilient.`,
  },
  {
    id: "borg-to-k8s",
    title: "From Borg to Kubernetes: Journey to a Cloud Standard",
    readTime: "5 min read",
    date: "Jan 2026",
    summary: "How Google's internal Borg system gave birth to Kubernetes, and why container orchestration became the backbone of modern infrastructure.",
    content: `Before containers became ubiquitous, running web scale software meant provisioning bulky Virtual Machines (VMs). While hypervisors provided isolation, they were resource-heavy, slow to boot, and cumbersome to scale dynamically.

### The Container Revolution
Docker popularized containers by packaging applications and their runtime dependencies directly atop the host kernel. But running isolated containers is easy; orchestrating thousands of interdependent microservices across hundreds of physical nodes is a different challenge entirely.

### Enter Borg and Kubernetes
Google had solved this internally years prior with **Borg**—a cluster management system running hundreds of thousands of jobs across fleets of machines. In 2014, Google took the architectural lessons from Borg and designed **Kubernetes** as an open-source standard, donating it to the Cloud Native Computing Foundation (CNCF).

### Core Problems Kubernetes Solves:
- **Declarative Desired State**: You describe what should run; K8s reconciliation loops ensure it stays running.
- **Self-Healing**: Automatically restarts crashed containers and reschedules pods when a node dies.
- **Service Discovery & Ingress**: Integrated DNS and internal load balancing.
- **Automated Rollouts & Canaries**: Zero-downtime updates with automated rollbacks upon health failure.

Today, Kubernetes is the undisputed operating system of the cloud.`,
  },
  {
    id: "encryption-vs-hashing",
    title: "Encryption vs Hashing: How Secure Systems Decide",
    readTime: "4 min read",
    date: "Dec 2025",
    summary: "Encryption protects confidentiality so authorized parties can read data. Hashing guarantees integrity so you know data hasn't been altered.",
    content: `A frequent question in application security is when to encrypt versus when to hash. While both are cryptographic operations, they serve fundamentally opposite operational goals.

### Encryption: Two-Way Confidentiality
Encryption is reversible. It takes plaintext and transforms it into ciphertext using an encryption algorithm and a secret key:
- **Symmetric (AES-256)**: Single shared key used for both encryption and decryption. Ideal for bulk database fields, file storage, and disk encryption.
- **Asymmetric (RSA, ECC)**: Public key for encryption, private key for decryption. Used in TLS handshakes and digital signatures.

Use encryption when the data must be read again by an authorized user (e.g., stored credentials, payment records, session payloads).

### Hashing: One-Way Integrity & Passwords
Hashing is irreversible. A hash function takes arbitrary input and produces a fixed-length mathematical fingerprint. Even changing a single character produces an entirely different hash (avalanche effect).
- **Integrity**: SHA-256 for checking file checksums and git commit hashes.
- **Passwords**: Salted, deliberately slow key-derivation algorithms like **bcrypt**, **Argon2**, or **scrypt** to protect against GPU brute-force attacks.

**Rule of thumb**: If you ever need to retrieve the original value, encrypt it. If you only ever need to verify a match, hash it.`,
  },
];

export const profilesAndOutput = [
  {
    title: "GitHub",
    url: "https://github.com/h-adarsh",
    description: "Open-source systems, AI agents & AppSec tooling",
  },
  {
    title: "X / @adarsh02_",
    url: "https://x.com/adarsh02_",
    description: "Daily Designing Data-Intensive Applications (DDIA) notes & KodeKloud 100 Days of AWS logs",
  },
  {
    title: "LinkedIn",
    url: "https://www.linkedin.com/in/h-adarsh/",
    description: "KodeKloud 100 Days of DevOps labs — Linux server admin, Bash automation & SSH/Tomcat",
  },
  {
    title: "LeetCode",
    url: "https://leetcode.com/u/h-adarsh/",
    description: "Data Structures & Algorithms problem solving",
  },
];
