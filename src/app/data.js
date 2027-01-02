// Shared portfolio content. Public copy only: no secrets, hostnames, PHI, or unverified savings.

export const site = {
  name: "Seth Riley",
  title: "Director of Data Engineering & AI Solutions",
  url: "https://seth-riley.com",
  linkedin: "https://www.linkedin.com/in/seth-riley/",
  github: "https://github.com/Setheryd",
  email: "seth.riley@comcast.net",
  resumePath: "/resume.pdf",
  resumeDownload: "Seth-Riley-Resume.pdf",
  description:
    "Seth Riley is Director of Data Engineering & AI Solutions. He builds reliable data platforms and is open to SRE and platform roles in Austin or Bastrop.",
  location: "Zionsville, Indiana",
  seeking: "Seeking SRE and platform infrastructure work. Open to relocation to Austin or Bastrop, Texas.",
  summary:
    "I came up from analyst to developer. I design the warehouse, ship the API, and stay with the platform after it is in production.",
};

export const navItems = [
  { id: "overview", label: "Overview" },
  { id: "mission", label: "About" },
  { id: "reveal", label: "Reveal" },
  { id: "rack", label: "Rack" },
  { id: "how", label: "How I build" },
  { id: "acceling", label: "Acceling" },
  { id: "sre", label: "Reliability" },
  { id: "fit", label: "Fit" },
  { id: "homelab", label: "Lab" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "rig", label: "Venture" },
  { id: "contact", label: "Contact" },
];

export const mission = {
  heading: "About",
  paragraphs: [
    "I moved from analyst to developer because reading the data was not enough. I do not just query the database; I design and build the warehouse itself. I do not just consume an API; I build the service that serves it, and I stay with the system after it ships.",
    "At Acceling Software I am Director of Data Engineering & AI Solutions. The work covers data engineering, software engineering, data design, and AI solutions for the Autosync platform used by home health agencies, including Absolute Caregivers and Ability Home Health.",
    "At Acceling I delivered a 400% revenue uplift from an API-first data product, a 500% increase in operational efficiency, a platform that supported 400% user growth, and automation of more than 90% of manual processing.",
    "I want that same ownership on platform infrastructure: reliable systems, with gates, alerts, and recovery paths that still work when people depend on them.",
  ],
};

export const commitStats = [
  { value: "5,000+", label: "commits all-time" },
  { value: "2,100+", label: "commits in 2026" },
];

export const commitFootnote =
  "Floors from GitHub commit search for Setheryd, default branches only.";

export const proof = [
  { value: "1,465", label: "API routes across 213 endpoint modules" },
  { value: "564", label: "mapped tables across 3 PostgreSQL databases" },
  { value: "386", label: "Alembic migrations across those 3 databases" },
  { value: "1,404", label: "backend test files" },
  { value: "181", label: "frontend pages and 1,086 UI components" },
  { value: "632", label: "frontend test files" },
  { value: "3,500+", label: "commits I authored across the Acceling platform repos" },
  { value: "750+", label: "Markdown engineering docs across the Acceling repos" },
];

export const howIBuild = {
  heading: "How I build",
  lead: "I am language-agnostic because the job is the system, and the tools include frontier models.",
  paragraphs: [
    "I work in Cursor with Composer, Grok, and Grok Bot agents, and I pick the model for the task. A fast model is the right choice for a narrow extraction step. A stronger model is the right choice when the change touches production data or a migration chain.",
    "The practice is secure by design. In a HIPAA environment, prompt logs keep metadata only. Production writes need an explicit approval. An agent playbook verifies the database target before it changes anything, and it stops after two failed attempts on the same error.",
    "One example is document intake. A Gemini Flash-Lite model, called through Vertex AI, reads scanned documents and suggests links to the right person or record. The flow is QR, then folder, then an AI suggestion, then human review. The AI never saves a link on its own. Prompt logs keep metadata only, and no PHI is logged.",
  ],
  points: [
    { title: "Right model, right task", detail: "Frontier models and coding agents are a force multiplier. They do not replace review, tests, or a rollback path." },
    { title: "Human in the loop", detail: "A QR code or a person can confirm a link. A model suggestion stays a suggestion until that review happens." },
    { title: "Secure by default", detail: "Vertex AI for the covered endpoint, no PHI in logs, no production write without approval, and secrets stay out of git." },
  ],
};

export const srePractice = [
  {
    title: "Silent failure is still failure",
    detail: "A scheduled job can exit 0 and still have logged errors. Silent-run detection promotes that run to a failure when the job's own telemetry says so.",
  },
  {
    title: "Scale profiles that match real clients",
    detail: "The production API uses weekday capacity and overnight scale-to-zero. The night cooldown was lengthened after open tabs caused repeated cold starts.",
  },
  {
    title: "Fail-open cache",
    detail: "The Redis L2 cache sits behind an in-process cache. If Redis is unavailable, the request falls back to memory and then the database.",
  },
  {
    title: "Change safety",
    detail: "The frontend cutover ran the same commit on the old host and the new one, then rolled back by image tag if needed.",
  },
  {
    title: "Database change control",
    detail: "Each PostgreSQL database has its own Alembic chain. A chain-integrity test fails a forked revision graph before deploy.",
  },
  {
    title: "Hybrid operations",
    detail: "Sentinel, Pilot, AccelingPC, and a DigitalOcean droplet stay reachable over Tailscale. The on-prem worker runs the scheduled fleet.",
  },
];

export const illustrativeWalkthrough = {
  label: "Illustrative walkthrough",
  note: "This walkthrough follows the cron-fleet silent-run control. It is a teaching sequence, not live telemetry and not a measured SLO.",
  steps: [
    { title: "Detect", detail: "A scheduled sync exits 0, but the summary line reports errors. Silent-run detection marks the run failed." },
    { title: "Triage", detail: "The ops view shows the job, the exit promotion, and whether the API is still serving staff reads." },
    { title: "Mitigate", detail: "The supervisor restarts within its policy. Repeated failure alerts by chat and email." },
    { title: "Review", detail: "The useful record is what the job logged, what the gate caught, and what the next run should check." },
  ],
};

export const fitMatrix = [
  { requirement: "Linux", evidence: "Containers, scheduled jobs, and Linux hosts in the hybrid lab.", status: "In practice" },
  { requirement: "Networking", evidence: "Tailscale mesh across on-prem machines and the cloud droplet.", status: "In practice" },
  { requirement: "Automation", evidence: "Cron supervisor, watchdog, and gated operational jobs.", status: "In practice" },
  { requirement: "Observability", evidence: "Request metrics, percentile views, job history, and OpenTelemetry.", status: "In practice" },
  { requirement: "Databases", evidence: "PostgreSQL with per-database Alembic chains and a migration runner.", status: "In practice" },
  { requirement: "CI/CD", evidence: "GitHub Actions with OIDC to Azure, staging and production environments.", status: "In practice" },
  { requirement: "On-call habits", evidence: "Alerts, written cutover and rollback paths, and fail-closed gates.", status: "In practice" },
  { requirement: "Python", evidence: "APIs, ETL, and automation in Python.", status: "In practice" },
  { requirement: "Kubernetes", evidence: "Actively building. Not yet claimed as production experience.", status: "Actively building" },
  { requirement: "Terraform", evidence: "Actively building. Not yet claimed as production experience.", status: "Actively building" },
];

export const homeLab = {
  heading: "Home lab",
  summary:
    "Sentinel is the always-on home server. Pilot is the main workstation. AccelingPC is the always-on on-prem work server. A DigitalOcean droplet runs cloud pollers. Tailscale connects them. The names are friendly labels only.",
  nodes: [
    { id: "sentinel", name: "Sentinel", role: "Always-on home server", detail: "Linux and Windows host for Postgres, local services, and scheduled jobs.", asset: "/assets/models/server-rack.glb" },
    { id: "pilot", name: "Pilot", role: "Main workstation", detail: "Primary workstation for day-to-day engineering.", asset: "/assets/models/desktop-tower.glb" },
    { id: "accelingpc", name: "AccelingPC", role: "On-prem work server", detail: "Always-on on-prem server for Acceling platform work.", asset: "/assets/models/monitor.glb" },
    { id: "droplet", name: "Droplet", role: "Cloud pollers", detail: "DigitalOcean droplet for scheduled cloud jobs.", asset: "/assets/models/power-strip.glb" },
  ],
};

export const autosync = {
  heading: "Autosync and AutoSync-API",
  lead: "Autosync is the multi-company operations dashboard. AutoSync-API is the FastAPI service and the data engineering layer behind it.",
  frontend: [
    "Next.js 15 and React 19 dashboard for Absolute Caregivers and Ability Home Health, with company routing and Microsoft Entra ID sign-in.",
    "181 pages, 1,086 components, and 59 server API routes, including a server-side proxy that keeps the gateway key off the browser.",
    "TanStack Query, tables, and virtualized lists, with 632 frontend test files.",
    "Moved from Azure Static Web Apps to Azure Container Apps after platform packaging limits blocked staging deploys.",
  ],
  api: [
    "FastAPI, SQLAlchemy 2, and Alembic: 1,465 routes, 564 mapped tables, and 386 migrations across three PostgreSQL databases.",
    "Dedicated REST routes are replacing generic SQL-shaped query and write endpoints. Writes move before reads.",
    "Redis L2 cache on a private endpoint, with fail-open behavior back to the in-process cache and the database.",
    "Request metrics, percentile views, cache hit headers, Log Analytics, OpenTelemetry, and 1,404 backend test files.",
  ],
  credit:
    "This is director-led team delivery. Where a teammate committed the base, the credit is that I directed the team that built it. My own commits across the platform repos are 3,500+.",
};

export const rigPlatform = {
  company: "Riley Investment Group LLC",
  role: "CEO, side venture",
  summary:
    "A side venture alongside the engineering career. Riley Investment Group is a hardware and infrastructure business. The systems behind it are reliability work: pollers, Cerberus, market-data sync, a publish guard, and gated automation.",
  systems: [
    { name: "Distributor pollers", detail: "Price and availability checks with alerts. Purchasing stays in dry-run by default." },
    { name: "Cerberus", detail: "Cerberus is the Postgres system of record behind RIG's price, availability, and market-data automation on Sentinel. It holds the operational schema, with Alembic migrations for sync state." },
    { name: "Market-data sync", detail: "Quota-aware sync that lands results in Cerberus." },
    { name: "Publish guard", detail: "Fail-closed policy check that refuses an unsafe listing and records the refusal." },
  ],
};

export const skills = [
  { category: "Cloud and delivery", items: ["Azure Container Apps", "API Management", "Docker", "GitHub Actions", "OIDC", "Linux", "Tailscale", "DigitalOcean", "Oracle Cloud"] },
  { category: "Data", items: ["Python", "SQL", "PostgreSQL", "Alembic", "SQLAlchemy", "ETL / ELT", "Oracle", "Snowflake", "Pandas"] },
  { category: "APIs and apps", items: ["FastAPI", "Flask", "Next.js", "React", "Node.js", "REST", "Webhooks"] },
  { category: "AI", items: ["Gemini Flash-Lite", "Vertex AI", "Document link suggestions", "Human review", "Agent playbooks", "Secure prompt logging"] },
  { category: "Currently building", items: ["Kubernetes", "Terraform"] },
];

export const experience = [
  {
    title: "Director of Data Engineering & AI Solutions",
    company: "Acceling Software LLC",
    duration: "July 2024 – Present",
    details: [
      "Direct the Autosync platform: dashboard, API, data layer, automation fleet, and AI document pipelines.",
      "LinkedIn also lists the earlier title Sr. Data Analyst & Full-Stack Developer for this company.",
    ],
  },
  {
    title: "Director of Innovation and Intake",
    company: "Absolute Caregivers, LLC",
    duration: "Mar 2022 – Present",
    details: [
      "Led the intake and data-management overhaul and the company's technology agenda.",
      "Set KPIs, data governance, and the reporting used for operational decisions.",
    ],
  },
  {
    title: "Lead Data Analyst",
    company: "Ability Home Health LLC",
    duration: "Mar 2022 – Present",
    details: ["Organized healthcare datasets and reported findings for management decisions."],
  },
  {
    title: "Data Integrity Analyst",
    company: "Custom Concrete",
    duration: "Nov 2021 – Mar 2022",
    details: ["Analyzed sales, marketing, and finance data and presented findings to executive management."],
  },
  {
    title: "Residential Project Coordinator",
    company: "Custom Concrete",
    duration: "Mar 2020 – Nov 2021",
    details: ["Coordinated single-home construction projects and tracked schedule, cost, and delivery."],
  },
  {
    title: "CEO",
    company: "Riley Investment Group LLC",
    duration: "Side venture",
    details: ["Hardware and infrastructure side venture, kept separate from the engineering career."],
  },
];

export const education = {
  school: "Indiana University Indianapolis",
  degree: "Bachelor of Science, Kinesiology and Exercise Science",
  years: "2013 – 2018",
};

export const certifications = [
  "DP-203: Data Engineering on Microsoft Azure",
  "IBM Data Science Professional Certificate",
  "Google Data Analytics Professional Certificate",
];

export const modelCredits = [
  { name: "computer_desktop_tower_a01", author: "NVIDIA SimReady Assets", license: "CC BY 4.0", source: "https://huggingface.co/datasets/nvidia/simready-assets" },
  { name: "computer_monitor_office_a01", author: "NVIDIA SimReady Assets", license: "CC BY 4.0", source: "https://huggingface.co/datasets/nvidia/simready-assets" },
  { name: "computer_keyboard_a01", author: "NVIDIA SimReady Assets", license: "CC BY 4.0", source: "https://huggingface.co/datasets/nvidia/simready-assets" },
  { name: "computer_mouse_office_b01", author: "NVIDIA SimReady Assets", license: "CC BY 4.0", source: "https://huggingface.co/datasets/nvidia/simready-assets" },
  { name: "electrical_cable_a01", author: "NVIDIA SimReady Assets", license: "CC BY 4.0", source: "https://huggingface.co/datasets/nvidia/simready-assets" },
  { name: "equipment_powerStrip_portable_c01", author: "NVIDIA SimReady Assets", license: "CC BY 4.0", source: "https://huggingface.co/datasets/nvidia/simready-assets" },
  { name: "Server Rack", author: "vinish.dev", license: "CC BY 4.0", source: "https://vinish.dev/free-3d-models/server-room" },
  { name: "Graphics Card and CPU", author: "Mint", license: "CC0 1.0", source: "https://mint.gg" },
  { name: "Circuit Board", author: "Benny Weimer, Poly Haven", license: "CC0 1.0", source: "https://polyhaven.com" },
];
