// src/app/data.js
// Single source of truth for portfolio content.
// Public repo: keep descriptions high-level. No secrets, hostnames, IPs, or account data.

export const site = {
  name: "Seth Riley",
  title: "Data & Platform Engineer / Site Reliability",
  url: "https://www.seth-riley.com",
  linkedin: "https://www.linkedin.com/in/seth-riley/",
  resumePath: "/resume.pdf",
  relocation: "Open to relocation: Austin, TX",
  seeking: "Seeking: SRE, Platform Infrastructure, Austin/Bastrop TX, open to relocation",
  storefront: "https://www.rileyinvestmentgroup.com",
  storefrontRepo: "https://github.com/Riley-Investment-Group-LLC/rileyinvestmentgroup",
  summary:
    "I came up from analyst to developer. I design and build the warehouse, the pipelines, and the APIs that serve it, then I stay with the system so it remains observable, recoverable, and useful. I am targeting site reliability and platform infrastructure work in Austin and Bastrop.",
  commits: {
    yearLabel: "2,100+",
    yearValue: 2100,
    yearCaption: "commits in 2026",
    allTimeLabel: "5,000+",
    allTimeValue: 5000,
    allTimeCaption: "commits all-time",
    footnote: "GitHub, default branches, as of Jan 2027",
  },
};

export const navItems = [
  { id: "overview", label: "Overview", hint: "Hero and operator panel" },
  { id: "reveal", label: "Reveal", hint: "Anamorphic name" },
  { id: "explode", label: "Rack", hint: "Exploded server" },
  { id: "mission", label: "Mission", hint: "Why this work" },
  { id: "sre", label: "SRE", hint: "Reliability in practice" },
  { id: "fit", label: "Fit", hint: "Role evidence matrix" },
  { id: "acceling", label: "Acceling", hint: "Platform case study" },
  { id: "homelab", label: "Lab", hint: "Home-lab topology" },
  { id: "services", label: "Services", hint: "Project catalog" },
  { id: "telemetry", label: "Telemetry", hint: "Sample charts" },
  { id: "repos", label: "Repos", hint: "Personal GitHub work" },
  { id: "rig", label: "Venture", hint: "Side venture" },
  { id: "stack", label: "Skills", hint: "Skills and tools" },
  { id: "experience", label: "Experience", hint: "Roles and timeline" },
  { id: "surfaces", label: "Surfaces", hint: "Website screenshots" },
  { id: "contact", label: "Contact", hint: "LinkedIn and résumé" },
];

export const mission = {
  seeking: "Seeking: SRE, Platform Infrastructure, Austin/Bastrop TX, open to relocation",
  body: [
    "I moved from analyst to developer because reading the data was not enough. I don't just query the database; I design and build the data warehouse itself. I don't just consume an API; I build the service that serves it. I want ownership of the whole path, from ingestion to the person who has to trust the result.",
    "That same ownership is what I bring to reliability. The work that matters to me is the part that has to stay up: scheduled jobs, health checks, fail-closed gates, and systems that recover without drama. I want to build reliable infrastructure for the most ambitious hardware people make.",
    "I am also here for a larger reason. I want to help expand the scope and scale of consciousness — more people able to see farther, build more carefully, and keep going. Reliable infrastructure is how that work stays real. I measure the work by outcomes I can stand behind.",
  ],
};

export const accelingProof = [
  { value: "650+", label: "engineering documents", detail: "Conservative count of internal Markdown docs across the Acceling repos, excluding small component READMEs." },
  { value: "3,500+", label: "commits by Seth", detail: "His own commits on the Acceling platform repos, beside director-led team delivery, as of Jan 2027." },
  { value: "2,100+", label: "commits in 2026", detail: "GitHub default branches, as of Jan 2027." },
  { value: "2", label: "Azure environments", detail: "Staging and production on Azure Container Apps." },
];

export const accelingInventory = [
  { label: "Environments", value: "Local Docker, staging, production" },
  { label: "Hosting", value: "Container Apps, API Management, PostgreSQL, Redis, Blob" },
  { label: "Delivery", value: "GitHub Actions with OIDC" },
  { label: "Compliance", value: "HIPAA-aligned logging and access control" },
];

export const accelingStudies = [
  {
    id: "migration",
    title: "Static Web Apps to Container Apps",
    credit: "Led and architected by Seth",
    problem: "After a large merge, staging frontend deploys on Azure Static Web Apps started failing on platform limits: a package size ceiling near 250 MB and warm-up timeouts. An earlier staging build had already run out of memory near 2 GB.",
    constraints: "Production had to stay up. Sign-in redirect URIs, custom domains, TLS, and environment secrets had to move with the app. The API was already on Container Apps.",
    action: "Seth led the migration and treated the failures as platform packaging limits, not an application bug. The team shipped a standalone Next.js image, a GitHub Actions deploy that signs in to Azure with OIDC, and staging and production frontends in the same container environment as the API. Staging moved first. Production ran in parallel until the cutover.",
    stack: ["Next.js", "Docker", "Azure Container Apps", "Azure Container Registry", "GitHub Actions", "OIDC"],
    outcome: "Staging and production frontends run on Container Apps. The old Static Web Apps host was decommissioned after the cutover. No uptime or latency figures are published here.",
    sre: "The useful part is the migration discipline: diagnose the platform limit, move staging first, verify the same build on both hosts, and keep a rollback.",
    timeline: [
      { when: "Oct 21, 2026", what: "Staging frontend build ran out of memory and needed a larger heap." },
      { when: "Dec 23, 2026", what: "Static Web Apps deploys failed on package size and warm-up limits." },
      { when: "Dec 24, 2026", what: "Staging frontend moved to Container Apps." },
      { when: "Dec 28–29, 2026", what: "Production ran in parallel, then DNS moved." },
      { when: "Dec 29, 2026", what: "Static Web Apps was decommissioned and its workflows removed." },
    ],
    rollback: "Rollback is redeploying a previous image tag. TLS was issued before DNS moved, and a preview hostname was used for a login smoke test.",
  },
  {
    id: "scale",
    title: "Off-hours scale-to-zero",
    credit: "Directed by Seth",
    problem: "The production API ran warm on a memory-heavy container. A diagnostic counted 625 worker kills in seven days with memory near the limit. Heavy scheduled routes were among the slowest.",
    constraints: "Staff traffic had to stay responsive during business hours. Background tabs kept polling. Scheduled jobs still had to run.",
    action: "Seth directed day and night capacity: weekday daytime stays warm, and nights and weekends can scale to zero and wake on demand. The night cooldown was lengthened after open tabs caused repeated scale flapping and slow cold starts. An hourly reconcile corrects drift. When the hosted schedule dropped runs, an on-prem scheduled task began dispatching the workflow, and the hosted schedule stayed as backup. He also directed the team that built the local cron-worker API, which runs the production API image on the workstation so heavy scheduled work stays off the cloud app.",
    stack: ["Azure Container Apps", "HTTP scaling", "GitHub Actions", "Windows Task Scheduler"],
    outcome: "Day and night profiles are documented, with wake-on-demand outside business hours. The local cron-worker API moved heavy scheduled work off the cloud app after the memory diagnostic. No cost-savings figure is published.",
    sre: "This is capacity work: separate the traffic profile from the idle profile, stop flapping, and do not trust a scheduler that silently skips runs.",
  },
  {
    id: "cutover",
    title: "Parallel production cutover",
    credit: "Led by Seth",
    problem: "Moving the production frontend could not be a single switch with no way back.",
    constraints: "The same commit had to be proven on the old host and the new host before DNS changed.",
    action: "Every production push deployed to both the old Static Web Apps host and the new Container App. A deploy-version endpoint showed the build id on each host. A preview hostname carried a full login smoke test. TLS was in place before the DNS cutover.",
    stack: ["Azure Container Apps", "DNS cutover", "Managed TLS", "Deploy-version smoke check"],
    outcome: "Production traffic moved only after the new host served the same commit. Rollback stayed a previous image tag.",
    sre: "Parallel run, smoke verification, and a written rollback are the release controls.",
  },
  {
    id: "alembic",
    title: "Multi-database schema versioning",
    credit: "Directed by Seth, including the base setup committed by the team",
    problem: "Schema changes had to stay ordered across several PostgreSQL databases, across local, staging, and production, and across feature branches.",
    constraints: "A forked migration chain can leave staging stamped at a revision the branch does not contain.",
    action: "Seth directed the team that built the per-database Alembic setup, then led the later chain work: environment flags, a target banner, merge revisions, and a chain-integrity test added after two forked-head incidents. The test checks the revision graph without needing a database.",
    stack: ["PostgreSQL", "Alembic", "Python"],
    outcome: "About 386 migration files sit in the main API repo, with a guard against forked chains.",
    sre: "Database change control is release safety. Ordering, branch merges, and a graph check prevent a deploy from landing on the wrong schema.",
  },
  {
    id: "redis",
    title: "Redis L2 cache with database fallback",
    credit: "Architected and directed by Seth",
    problem: "A heavy overlap-hours view was slow under repeated range queries.",
    constraints: "The cache had to fail open. If Redis was unavailable, the request still had to reach the in-process cache and the database.",
    action: "Seth directed a shared Redis cache behind the in-process cache, piloted in staging, then enabled in production on a private endpoint with public access disabled. The rollout was phased, with the shared cache switched off and then on.",
    stack: ["Redis", "Private endpoint", "FastAPI", "PostgreSQL"],
    outcome: "The shared cache was enabled in production in December 2026. No latency numbers are published here.",
    sre: "A cache that fails open protects the request path. The database remains the source of truth.",
  },
  {
    id: "cron",
    title: "Cron fleet reliability",
    credit: "Directed by Seth, with hands-on work on silent-failure detection",
    problem: "Dozens of scheduled jobs run on a dedicated workstation. A job can exit successfully while logging errors, which hides the failure.",
    constraints: "Jobs need restart policy, a maintenance window, and an alert path that does not depend on someone watching a console.",
    action: "Seth directed the cron fleet and led silent-run detection that treats a successful exit as a failure when error counts, error lines, or tracebacks appear. The fleet uses a supervisor, a watchdog, and a job log contract. Run history is kept, and repeated failures alert.",
    stack: ["Python", "Windows service", "Watchdog", "Teams and email alerts"],
    outcome: "Silent failures are promoted to failed runs, with recent history available for review.",
    sre: "A zero exit code is not health. Detection, restart, and alerting are the operating loop.",
  },
  {
    id: "observability",
    title: "API observability",
    credit: "Directed by Seth",
    problem: "Latency and error questions needed request-level evidence, not a single average.",
    constraints: "Metrics and logs had to stay free of request and response bodies.",
    action: "Request middleware records path, method, status, and response time. Monitoring views report p50, p95, and p99, slow endpoints, and grouped 404s. Cache hit and miss headers cover dashboard counters. Container logs go to the cloud log store, and OpenTelemetry was added.",
    stack: ["FastAPI", "OpenTelemetry", "Log Analytics", "Azure Monitor"],
    outcome: "Latency percentiles and noisy routes can be inspected without reading payload bodies.",
    sre: "p50, p95, and p99 are the service-level signals. Averages hide the tail.",
  },
  {
    id: "hipaa",
    title: "HIPAA security controls",
    credit: "Directed by Seth. He led the CI login fix after an expired secret broke deploys, moving authentication to OIDC.",
    problem: "A healthcare platform cannot log payloads, leave secrets in git, or rely on a client secret that expires.",
    constraints: "Sensitive identifiers need encryption and permission-gated reveal. Sign-in and automation credentials need separate lanes.",
    action: "API logging avoids request and response bodies. Sensitive identifiers are stored as ciphertext, with reveal gated by permission. Domain allow-listing is enforced on the server. CI authentication moved from an expiring client secret to OIDC after that secret expired and broke deploys.",
    stack: ["Microsoft Entra ID", "OIDC", "Permission templates", "Application-level encryption"],
    outcome: "Logging, secret handling, and deploy authentication follow least privilege. No patient data is described here.",
    sre: "Secrets lifecycle and auditability are production controls, not a separate compliance appendix.",
  },
  {
    id: "extension",
    title: "Internal Chrome extension",
    credit: "Led by Seth",
    problem: "Staff who opened a visit link from the dashboard landed on the EVV vendor page, but the edit screen did not open from the URL, so they had to search by hand.",
    constraints: "The extension had to be permission-gated, distributable by policy, and tested without the live vendor site.",
    action: "Seth led a Manifest V3 extension that finds the visit, runs the page search, opens the edit screen, and restores the link after login. Optional login fill stays in local extension storage. It ships with unit, harness, and fleet tests.",
    stack: ["Manifest V3", "Chrome extension", "Enterprise policy"],
    outcome: "The deep link opens the edit screen instead of stopping on the vendor landing page.",
    sre: "Removing a manual search step is reliability for the people who run the workflow, and the tests keep the helper from drifting.",
  },
  {
    id: "agents",
    title: "Agent-driven engineering and document pipelines",
    credit: "Directed by Seth",
    problem: "Document extraction and engineering changes needed guardrails before anything touched production data.",
    constraints: "Prompt logs cannot store document contents. Production writes need approval. The database target has to be verified first.",
    action: "The document API does OCR and model extraction, and was deployed to container apps on a private network with post-deploy checks. Report narratives use typed schemas and fail instead of returning blank output. Agent playbooks split work into review-sized tasks, verify the database target, and forbid production writes without approval.",
    stack: ["FastAPI", "OCR", "LLM extraction", "Azure Container Apps", "Agent playbooks"],
    outcome: "Extraction and agent work run with explicit stop conditions and metadata-only prompt logs.",
    sre: "Automation is useful only with a verified target, an approval gate, and a failure that stops instead of inventing output.",
  },
];

export const accelingCareer = [
  { when: "2024", what: "Company site and product pages." },
  { when: "2024–2025", what: "On-prem automation: scheduled jobs, scrapers, and the first heartbeat monitor." },
  { when: "2025", what: "First working OCR pipeline, then dashboard and API work." },
  { when: "2026", what: "Platform ownership: containers, staging and production, migrations, cache, observability, scale-to-zero, and the frontend migration." },
];

export const accelingArchitecture = {
  caption:
    "Public view of the Acceling platform: staff browsers, the Next.js web tier, the API edge, data stores, the on-prem worker, document services, and delivery. Staging and production are separate. Not a live inventory.",
  nodes: [
    { id: "staff", label: "Staff browsers", x: 12, y: 14, paths: ["prod", "staging"] },
    { id: "entra", label: "Entra ID", x: 32, y: 14, paths: ["prod", "staging"] },
    { id: "web", label: "Prod web", x: 52, y: 14, paths: ["prod"] },
    { id: "webstg", label: "Staging web", x: 72, y: 14, paths: ["staging"] },
    { id: "proxy", label: "API proxy", x: 52, y: 32, paths: ["prod", "staging"] },
    { id: "apim", label: "API Management", x: 52, y: 48, paths: ["prod", "staging"] },
    { id: "api", label: "FastAPI", x: 52, y: 64, paths: ["prod", "staging"] },
    { id: "pg", label: "PostgreSQL", x: 28, y: 82, paths: ["prod", "staging"] },
    { id: "redis", label: "Redis L2", x: 52, y: 82, paths: ["prod", "staging"] },
    { id: "blob", label: "Blob storage", x: 76, y: 82, paths: ["prod", "staging"] },
    { id: "worker", label: "On-prem worker", x: 16, y: 48, paths: ["jobs"] },
    { id: "aid", label: "Document API", x: 84, y: 48, paths: ["jobs"] },
  ],
  edges: [
    ["staff", "entra", "prod"],
    ["staff", "web", "prod"],
    ["staff", "webstg", "staging"],
    ["web", "proxy", "prod"],
    ["webstg", "proxy", "staging"],
    ["proxy", "apim", "prod"],
    ["proxy", "apim", "staging"],
    ["apim", "api", "prod"],
    ["apim", "api", "staging"],
    ["api", "pg", "prod"],
    ["api", "redis", "prod"],
    ["api", "blob", "prod"],
    ["api", "pg", "staging"],
    ["worker", "pg", "jobs"],
    ["worker", "aid", "jobs"],
  ],
  paths: {
    prod: ["staff", "web", "proxy", "apim", "api", "pg"],
    staging: ["staff", "webstg", "proxy", "apim", "api", "pg"],
    jobs: ["worker", "aid", "pg"],
  },
};

export const impact = [
  {
    value: "400%",
    label: "revenue uplift",
    detail: "Delivered a 400% revenue uplift by architecting and launching a new API-first data product, from data ingestion to monetization.",
  },
  {
    value: "500%",
    label: "operational efficiency",
    detail: "Increased operational efficiency by 500% with predictive models and automated, self-service analytics dashboards.",
  },
  {
    value: "400%",
    label: "user growth supported",
    detail: "Architected a cloud data platform that supported a 400% user base increase without performance degradation.",
  },
  {
    value: "90%+",
    label: "manual processing automated",
    detail: "Automated over 90% of manual data processing with Playwright scrapers and ETL jobs.",
  },
];

export const srePractice = {
  intro:
    "Reliability habits from systems Seth actually runs or has shipped. Details stay high-level. Interactive widgets below use sample data only.",
  practices: [
    {
      title: "SLO and error-budget thinking",
      evidence:
        "Treat availability and change risk as a budget: ship when the system is healthy, slow down when alerts and failed jobs say otherwise.",
    },
    {
      title: "Monitoring and alerting",
      evidence:
        "Distributor pollers raise Discord alerts. APIs expose health checks. Cron supervisors alert on repeated job failures.",
    },
    {
      title: "Incident response and blameless review",
      evidence:
        "When a job or publish path fails, the useful record is what happened, what the system refused, and what to change — not who to blame.",
    },
    {
      title: "Runbooks and cutover docs",
      evidence:
        "Platform work includes getting-started, cutover, and operations notes so a service can be restarted, checked, and handed off.",
    },
    {
      title: "Safety gates",
      evidence:
        "Purchasing and auto-PO paths stay in dry-run by default. The publish guard refuses unsafe listings and writes a refusal record.",
    },
    {
      title: "Hybrid infrastructure",
      evidence:
        "DigitalOcean droplet, on-prem Windows and Linux servers, Tailscale mesh, Postgres with Alembic migrations, Docker, and GitHub Actions CI.",
    },
  ],
};

export const fitMatrix = [
  { requirement: "Linux", evidence: "Operates Linux hosts, containers, and scheduled jobs.", status: "practiced" },
  { requirement: "Networking", evidence: "Tailscale mesh between on-prem servers and cloud services.", status: "practiced" },
  { requirement: "Automation", evidence: "Pollers, cron supervisors, ETL jobs, and gated procurement workflows.", status: "practiced" },
  { requirement: "Observability", evidence: "Health checks, Discord alerts, job monitors, and audit logs.", status: "practiced" },
  { requirement: "Databases", evidence: "PostgreSQL schemas and Alembic migrations for warehouse and policy data.", status: "practiced" },
  { requirement: "CI/CD", evidence: "GitHub Actions CI, including tests against Postgres.", status: "practiced" },
  { requirement: "On-call habits", evidence: "Runs always-on jobs, pollers, and warehouse systems that need watch, alert, and recovery.", status: "practiced" },
  { requirement: "Python scripting", evidence: "Primary language for APIs, pollers, migrations, and automation.", status: "practiced" },
  {
    requirement: "Kubernetes",
    evidence: "Actively building. Upcoming demo: k3s + Terraform + Prometheus/Grafana.",
    status: "building",
    href: "#fit-k8s-demo",
  },
  {
    requirement: "Terraform",
    evidence: "Actively building. Upcoming demo: k3s + Terraform + Prometheus/Grafana.",
    status: "building",
    href: "#fit-k8s-demo",
  },
];

// High-level Acceling platform writeup. Private repos: no links, no secrets, no PHI.
export const accelingPlatform = {
  role: "Director of Data Engineering & AI Solutions",
  summary:
    "As Director of Data Engineering & AI Solutions, Seth led the Acceling platform team across data engineering, software engineering, data design, and AI solutions. Delivery was director-led: he owned architecture and implementation oversight for the dashboards, APIs, scheduled ingest, AI document tooling, on-prem worker, company web app, and serverless API router, with 3,500+ commits of his own.",
  services: [
    {
      id: "autosync",
      nodeId: "autosync",
      name: "Autosync",
      repo: "AccelingSoftware/Autosync",
      layer: "Dashboard",
      stack: ["Next.js", "JavaScript", "Microsoft Entra ID"],
      summary:
        "Multi-company operations dashboard with separate company workspaces, Entra ID sign-in, charts, and API-backed views.",
    },
    {
      id: "autosync-api",
      nodeId: "autosync-api",
      name: "AutoSync-API",
      repo: "AccelingSoftware/AutoSync-API",
      layer: "API",
      stack: ["Python", "FastAPI", "Alembic", "Docker"],
      summary:
        "FastAPI backend for the AutoSync platform: authenticated APIs, health checks, audit logging, and schema migrations.",
    },
    {
      id: "autosync-cron",
      nodeId: "cron",
      name: "Autosync-Cron",
      repo: "AccelingSoftware/Autosync-Cron",
      layer: "Ingest",
      stack: ["Python", "Supervisor", "Windows"],
      summary:
        "Windows-friendly job supervisor that runs scheduled and long-running workers, posts results to AutoSync over HTTP, and includes a local ops monitor.",
    },
    {
      id: "aidgent",
      nodeId: "aidgent",
      name: "AiDGENT",
      repo: "AccelingSoftware/AiDGENT",
      layer: "AI app",
      stack: ["Next.js", "JavaScript", "Microsoft Entra ID"],
      summary:
        "Next.js application for scheduling tools and document workflows. Browser calls go through server routes so API credentials stay off the client.",
    },
    {
      id: "aidgent-api",
      nodeId: "aidgent-api",
      name: "AiDGENT-API",
      repo: "AccelingSoftware/AiDGENT-API",
      layer: "AI API",
      stack: ["Python", "FastAPI", "Docker", "Azure Container Apps"],
      summary:
        "Python PDF parsing and extraction API, containerized and deployed behind an API gateway, with Postgres migrations for Acceling data.",
    },
    {
      id: "acceling-web",
      nodeId: "web",
      name: "Acceling-Software",
      repo: "AccelingSoftware/Acceling-Software",
      layer: "Web app",
      stack: ["Next.js", "TypeScript"],
      summary:
        "Acceling Software company web application, built in TypeScript on Next.js.",
    },
    {
      id: "onprem",
      nodeId: "onprem",
      name: "On-prem workstation",
      repo: "AccelingSoftware/Acceling_Software_on_prem_workstation",
      layer: "Worker",
      stack: ["Python", "Windows", "ETL"],
      summary:
        "Dedicated-workstation automation: main-loop ETL, a guardian process, batch scripts, and a local HTML monitor.",
    },
    {
      id: "router",
      nodeId: "router",
      name: "serverless API router",
      repo: "Setheryd/serverless_acceling_software_api_router",
      layer: "Edge API",
      stack: ["Next.js", "Neon Postgres", "Prisma"],
      summary:
        "Next.js serverless API router connected to Neon Postgres, used as a lightweight Acceling API path.",
    },
  ],
  nodes: [
    { id: "web", label: "Acceling web", x: 50, y: 12 },
    { id: "autosync", label: "Autosync UI", x: 22, y: 34 },
    { id: "aidgent", label: "AiDGENT UI", x: 78, y: 34 },
    { id: "autosync-api", label: "AutoSync API", x: 22, y: 56 },
    { id: "aidgent-api", label: "AiDGENT API", x: 78, y: 56 },
    { id: "cron", label: "Cron / ingest", x: 38, y: 78 },
    { id: "onprem", label: "On-prem worker", x: 62, y: 78 },
    { id: "router", label: "API router", x: 50, y: 92 },
  ],
  edges: [
    ["web", "autosync"],
    ["web", "aidgent"],
    ["autosync", "autosync-api"],
    ["aidgent", "aidgent-api"],
    ["cron", "autosync-api"],
    ["cron", "aidgent-api"],
    ["onprem", "cron"],
    ["router", "autosync-api"],
  ],
};

export const availableAssets = {
  heroLoop: false,
  heroPoster: false,
  headshot: true,
  homelabGlb: true,
  missionPortrait: false,
};

export const modelCredits = [
  {
    name: "computer_desktop_tower_a01",
    author: "NVIDIA SimReady Assets",
    source: "https://huggingface.co/datasets/nvidia/simready-assets",
    license: "CC BY 4.0",
    use: "Desktop tower in the home-lab scene and the anamorphic reveal",
  },
  {
    name: "Circuit Board",
    author: "Benny Weimer",
    source: "https://polyhaven.com/a/circuit_board",
    license: "CC0 1.0",
    use: "Silicon and board motif in the home-lab scene",
  },
  {
    name: "Desk computer",
    author: "Kenney",
    source: "https://kenney.nl/assets/space-kit",
    license: "CC0 1.0",
    use: "Workstation motif for Pilot",
  },
  {
    name: "Satellite dish",
    author: "Kenney",
    source: "https://kenney.nl/assets/space-kit",
    license: "CC0 1.0",
    use: "Cloud-link motif for the DigitalOcean droplet",
  },
  {
    name: "Craft speeder",
    author: "Kenney",
    source: "https://kenney.nl/assets/space-kit",
    license: "CC0 1.0",
    use: "Unbranded launch motif, with no rocket-engine branding",
  },
];

export const assetSlots = {
  heroLoop: "/assets/hero-loop.mp4",
  heroPoster: "/assets/hero-poster.webp",
  headshot: "/assets/headshot.webp",
  homelabGlb: "/assets/homelab.glb",
  missionPortrait: "/assets/mission-portrait.webp",
};

export const homelab = {
  caption:
    "Home-lab and hybrid stack. Friendly names only: Sentinel, Pilot, AccelingPC, and a DigitalOcean droplet, joined over Tailscale. Not a live inventory.",
  nodes: [
    {
      id: "sentinel",
      label: "Sentinel",
      detail: "Always-on home Linux/Windows server hosting Postgres, MCP servers, and scheduled jobs.",
      position: [0, 0.4, 0],
    },
    {
      id: "pilot",
      label: "Pilot",
      detail: "Main Windows workstation.",
      position: [-2.2, -0.4, 1.1],
    },
    {
      id: "accelingpc",
      label: "AccelingPC",
      detail: "Always-on on-prem work server.",
      position: [2.1, -0.2, 0.8],
    },
    {
      id: "droplet",
      label: "DigitalOcean droplet",
      detail: "Cloud host for pollers.",
      position: [0.2, 1.5, -1.6],
    },
  ],
  links: [
    ["sentinel", "pilot"],
    ["sentinel", "accelingpc"],
    ["sentinel", "droplet"],
    ["pilot", "accelingpc"],
    ["accelingpc", "droplet"],
  ],
};

export const rigPlatform = {
  kicker: "Side venture",
  title: "Riley Investment Group",
  summary:
    "A side venture where Seth is CEO, focused on computer hardware and infrastructure-as-a-service. It sits beside the engineering career, not ahead of it. The systems behind it are framed here as infrastructure and SRE work.",
  systems: [
    {
      name: "Distributor pollers",
      summary: "Scheduled pollers that track distributor price and availability and raise alerts.",
      tags: ["Python", "Polling", "Alerting"],
    },
    {
      name: "Postgres warehouse",
      summary: "Warehouse schema and Alembic migrations for merchandise, dropship, and related operations data.",
      tags: ["PostgreSQL", "Alembic", "SQLAlchemy"],
    },
    {
      name: "eBay market-data sync",
      summary: "Quota-aware marketplace sync that lands results in the warehouse, with CI and tests.",
      tags: ["Python", "PostgreSQL", "CI"],
    },
    {
      name: "Publish guard",
      summary: "Fail-closed pre-publish policy check that refuses unsafe listings and records the refusal.",
      tags: ["PostgreSQL", "Policy", "Audit"],
    },
    {
      name: "Gated automation",
      summary: "Procurement automation that stays in dry-run by default until a person opens the gate.",
      tags: ["Automation", "Dry-run", "Safety"],
    },
  ],
};

export const personalRepos = [
  {
    name: "pokemon-card-analyzer",
    href: "https://github.com/Setheryd/pokemon-card-analyzer",
    isPrivate: false,
    summary: "Personal project that uses multiple APIs, including OCR, to identify and value Pokémon cards from an image.",
    tags: ["JavaScript", "Node.js", "OCR"],
  },
  {
    name: "VirtueBuy",
    href: "https://github.com/Setheryd/VirtueBuy",
    isPrivate: false,
    summary: "Public Remix and TypeScript web app starter on Seth’s GitHub.",
    tags: ["Remix", "TypeScript"],
  },
  {
    name: "ClearChromeCache",
    href: "https://github.com/Setheryd/ClearChromeCache",
    isPrivate: false,
    summary: "Chrome extension that clears browser cache on a user-defined interval.",
    tags: ["JavaScript", "Chrome extension"],
  },
  {
    name: "seth-riley-portfolio",
    href: "https://github.com/Setheryd/seth-riley-portfolio",
    isPrivate: false,
    summary: "This public portfolio site.",
    tags: ["Next.js", "CSS"],
  },
  {
    name: "Adhere-API",
    href: null,
    isPrivate: true,
    summary: "API for automated healthcare compliance and eligibility status checks.",
    tags: ["Python", "API"],
  },
  {
    name: "Adhere-WebApp",
    href: null,
    isPrivate: true,
    summary: "Web app for automated compliance workflows.",
    tags: ["JavaScript"],
  },
  {
    name: "Visit-Note-Generation",
    href: null,
    isPrivate: true,
    summary: "Python system that generates visit notes from raw data using processing and templating.",
    tags: ["Python", "PDF"],
  },
  {
    name: "PrivatePayLTSS",
    href: null,
    isPrivate: true,
    summary: "Web portal for private-pay clients with login, service selection, and Stripe prepay.",
    tags: ["Vue", "Firebase", "Stripe"],
  },
  {
    name: "serverless_acceling_software_api_router",
    href: null,
    isPrivate: true,
    summary: "Next.js serverless API router connected to Neon Postgres.",
    tags: ["Next.js", "Prisma", "Postgres"],
  },
  {
    name: "RileyInvestmentGroupVM",
    href: null,
    isPrivate: true,
    summary: "Virtual-machine data engine that populates a data warehouse.",
    tags: ["Python", "ETL"],
  },
  {
    name: "riley-realty",
    href: null,
    isPrivate: true,
    summary: "TypeScript realty web project.",
    tags: ["TypeScript"],
  },
  {
    name: "ShortQRL",
    href: null,
    isPrivate: true,
    summary: "API that generates QR codes and shortens links.",
    tags: ["JavaScript"],
  },
  {
    name: "Waiver-Eligibility-Status",
    href: null,
    isPrivate: true,
    summary: "Python project for waiver eligibility status checks.",
    tags: ["Python"],
  },
  {
    name: "Pavillio-EMR-API",
    href: null,
    isPrivate: true,
    summary: "JavaScript API client for reading and writing through an exposed EMR API.",
    tags: ["JavaScript", "API"],
  },
  {
    name: "forms.absolutecaregivers.com",
    href: null,
    isPrivate: true,
    summary: "Next.js prefill form app for employee questionnaire submission.",
    tags: ["Next.js", "TypeScript"],
  },
  {
    name: "forms.abilityhomehealthservices.com",
    href: null,
    isPrivate: true,
    summary: "Form web app using time-sensitive tokens and automated emails with generated links.",
    tags: ["Next.js", "TypeScript"],
  },
  {
    name: "multifamily",
    href: null,
    isPrivate: true,
    summary: "Multifamily deal finder for scaling a real estate portfolio.",
    tags: ["HTML"],
  },
  {
    name: "remix-of-pro-assist-app",
    href: null,
    isPrivate: true,
    summary: "TypeScript assist-app project.",
    tags: ["TypeScript"],
  },
];

export const websites = [
  {
    name: "Acceling Software",
    description: "A software solutions provider specializing in automation and data engineering.",
    pages: [
      { name: "Home", image: "/acceling-home1.webp" },
      { name: "Aidgent", image: "/aidgent 1.webp" },
      { name: "Adhere", image: "/adhere 1.webp" },
      { name: "Release Notes", image: "/release 1.webp" },
    ],
  },
  {
    name: "Absolute Caregivers",
    description: "A home healthcare agency providing compassionate and professional care.",
    pages: [
      { name: "Home", image: "/absolute 1.webp" },
      { name: "Services", image: "/absolute 2.webp" },
      { name: "VIP Care", image: "/absolute 3.webp" },
      { name: "Careers", image: "/absolute 4.webp" },
      { name: "South Bend", image: "/absolute 5.webp" },
      { name: "Blog", image: "/absolute 6.webp" },
    ],
  },
  {
    name: "Ability Home Health",
    description: "A trusted provider of in-home health services.",
    pages: [
      { name: "Home", image: "/ability 1.webp" },
      { name: "Page 2", image: "/ability 2.webp" },
      { name: "Page 3", image: "/ability 3.webp" },
    ],
  },
];

// High-level topology drawn only from public project writeups. Not a live inventory.
export const topology = {
  caption:
    "High-level view of the hybrid setup described in the project writeups: a DigitalOcean droplet, Windows servers with Docker and scheduled jobs, Tailscale, Azure Container Apps, a Postgres warehouse, and GitHub Actions CI. Not a live inventory.",
  nodes: [
    { id: "ci", label: "GitHub Actions CI", detail: "CI tests, including checks against Postgres", x: 50, y: 12 },
    { id: "azure", label: "Azure Container Apps", detail: "Cloud side of the hybrid setup", x: 82, y: 32 },
    { id: "droplet", label: "DigitalOcean droplet", detail: "Docker host for the distributor poller", x: 18, y: 32 },
    { id: "tailscale", label: "Tailscale", detail: "Connects on-prem servers to cloud services", x: 50, y: 48 },
    { id: "onprem", label: "Windows servers", detail: "Docker services and scheduled jobs", x: 22, y: 74 },
    { id: "postgres", label: "Postgres warehouse", detail: "Alembic migrations for market-data and policy work", x: 78, y: 74 },
    { id: "alerts", label: "Discord alerts", detail: "Price and availability notifications", x: 50, y: 90 },
  ],
  edges: [
    ["ci", "postgres"],
    ["ci", "droplet"],
    ["droplet", "tailscale"],
    ["azure", "tailscale"],
    ["onprem", "tailscale"],
    ["tailscale", "postgres"],
    ["droplet", "alerts"],
  ],
};

export const projects = [
  {
    name: "Distributor price & availability pipeline",
    href: null,
    description:
      "A TD SYNNEX SFTP/API poller running in Docker on a DigitalOcean droplet. It tracks distributor price and availability, sends Discord alerts, and can submit gated auto-POs that stay in dry-run by default.",
    tags: ["Python", "Docker", "SFTP", "DigitalOcean", "Alerting"],
    isPrivate: true,
  },
  {
    name: "eBay market-data sync",
    href: null,
    description:
      "A quota-aware eBay Browse API comp-pricing sync with a 5,000 calls/day budget, a local counter, and a winner-product scanner. Results land in a Postgres warehouse with Alembic migrations, CI, and 39+ tests. The first production run synced 1,500 items with zero errors and zero rate-limit hits.",
    tags: ["Python", "PostgreSQL", "Alembic", "eBay API", "CI"],
    isPrivate: true,
  },
  {
    name: "Publish guard",
    href: null,
    description:
      "A fail-closed pre-publish policy check backed by Postgres, including an Alembic migration, role grants, a refusal audit log, and CI tests against a real Postgres instance.",
    tags: ["PostgreSQL", "Alembic", "Policy", "CI", "Audit"],
    isPrivate: true,
  },
  {
    name: "Hybrid on-prem / cloud ops",
    href: null,
    description:
      "Windows servers running Docker services and scheduled jobs, connected over Tailscale, with Azure Container Apps and DigitalOcean on the cloud side.",
    tags: ["Docker", "Windows", "Tailscale", "Azure", "DigitalOcean"],
    isPrivate: true,
  },
  {
    name: "AI agent operations",
    href: null,
    description:
      "A fleet of coordinated AI agents that run procurement operations behind human approval gates.",
    tags: ["AI Agents", "Automation", "Human-in-the-loop", "Ops"],
    isPrivate: true,
  },
  {
    name: "Adhere-API",
    href: null,
    description:
      "Backend API for running automated healthcare compliance and eligibility status checks, serving as the data backbone for the Adhere platform.",
    tags: ["Python", "FastAPI", "Playwright", "API Design"],
    isPrivate: true,
  },
  {
    name: "AiDGENT Platform",
    href: null,
    description:
      "Acceling Software’s AI document and scheduling platform: a Next.js app plus a FastAPI parsing service for structured extraction and workflow tools.",
    tags: ["Next.js", "Python", "FastAPI", "Document AI"],
    isPrivate: true,
  },
  {
    name: "Adhere (Electron App)",
    href: null,
    description:
      "A cross-platform desktop application for healthcare compliance, built with Electron and featuring robust data handling and a rich user interface.",
    tags: ["JavaScript", "Electron", "CSS", "HTML", "Desktop App"],
    isPrivate: true,
  },
  {
    name: "PrivatePayLTSS",
    href: null,
    description:
      "A full-stack web portal for Absolute Caregivers' private pay clients, featuring user auth and Stripe payment integration.",
    tags: ["Vue.js", "Vite", "Firebase", "Stripe"],
    isPrivate: true,
  },
  {
    name: "AutoSyncPro-Electron",
    href: null,
    description:
      "A professional data synchronization desktop application built with Electron, featuring a complex JavaScript frontend for syncing data.",
    tags: ["JavaScript", "Electron", "Node.js", "CSS"],
    isPrivate: true,
  },
  {
    name: "serverless_api_router",
    href: null,
    description:
      "A Next.js project demonstrating a serverless API architecture connected to a Neon serverless Postgres database for scalable performance.",
    tags: ["Next.js", "Serverless", "PostgreSQL", "Prisma"],
    isPrivate: true,
  },
  {
    name: "Visit-Note-Generation",
    href: null,
    description:
      "A Python-based system to automate the generation of visit notes from raw data, using data processing and templating.",
    tags: ["Python", "Data Processing", "Automation", "PDF"],
    isPrivate: true,
  },
  {
    name: "Pokemon Card Analyzer",
    href: "https://github.com/Setheryd/pokemon-card-analyzer",
    description:
      "A personal project that uses multiple APIs, including OCR with Tesseract.js, to identify, evaluate, and value Pokémon cards from an image.",
    tags: ["JavaScript", "Node.js", "Tesseract.js", "Axios"],
    isPrivate: false,
  },
  {
    name: "Acceling-Software WebApp",
    href: null,
    description:
      "The Acceling Software company web application, built with Next.js and TypeScript.",
    tags: ["Next.js", "TypeScript", "Full-Stack"],
    isPrivate: true,
  },
];

export const skills = [
  {
    category: "Cloud & DevOps",
    items: [
      "Azure (Container Apps, Data Factory, Blob Storage)",
      "Oracle Cloud (OCI)",
      "Docker",
      "Git",
      "GitHub Actions (CI/CD)",
      "Cron",
      "Linux",
      "Virtual Machines",
      "Tailscale",
      "DigitalOcean",
      { name: "Kubernetes", status: "actively building" },
      { name: "Terraform", status: "actively building" },
    ],
  },
  {
    category: "Data Engineering & Warehousing",
    items: [
      "Python (Pandas, PySpark)",
      "SQL",
      "ETL / ELT",
      "Oracle",
      "PostgreSQL",
      "Snowflake",
      "Data Architecture",
      "Data Modeling",
      "Data Warehousing",
      "Apache Spark",
      "Azure SQL",
      "Azure Data Factory",
      "Data Governance",
    ],
  },
  {
    category: "Backend & API Development",
    items: [
      "Flask",
      "FastAPI",
      "Node.js",
      "REST APIs",
      "Webhooks",
      "Nginx",
      "API Design & Security",
      "Microservices",
      "Electron",
    ],
  },
  {
    category: "AI & Machine Learning",
    items: [
      "Google Gemini API",
      "Natural Language Processing (NLP)",
      "Predictive Modeling",
      "Scikit-learn",
      "Jupyter Notebooks",
      "NumPy",
      "Machine Learning",
    ],
  },
  {
    category: "BI & Visualization",
    items: ["Tableau", "Power BI", "Metabase", "DAX", "Next.js", "React", "JavaScript"],
  },
];

export const education = {
  school: "Indiana University Indianapolis",
  degree: "Bachelor of Science, Kinesiology and Exercise Science",
  years: "2013 – 2018",
};

export const certifications = [
  { name: "DP-203: Data Engineering on Microsoft Azure", issuer: "Microsoft", issued: "Mar 2023" },
  { name: "IBM Data Science Professional Certificate", issuer: "IBM", issued: "Sep 2022" },
  { name: "Google Data Analytics Professional Certificate", issuer: "Google", issued: "Apr 2022" },
  { name: "Triggering Zaps with Webhooks", issuer: "Zapier", issued: "Aug 2024" },
  { name: "SQL", issuer: "Sololearn", issued: "Oct 2021" },
  { name: "Python Core", issuer: "Sololearn", issued: "Oct 2021" },
  { name: "DAX", issuer: "Enterprise DNA", issued: "May 2021" },
  { name: "Analyzing and Visualizing Data with Microsoft Power BI", issuer: "Enterprise DNA", issued: "May 2021" },
  { name: "OSHA 10", issuer: "OSHAcademy", issued: "Mar 2020" },
];

export const experience = [
  {
    title: "Director of Data Engineering & AI Solutions",
    company: "Acceling Software LLC",
    duration: "Jul 2024 – Present",
    details: [
      "Scope: data engineering, software engineering, data design, and AI solutions.",
      "Architect and deploy end-to-end data solutions, from automated ingestion and cloud warehousing to AI enrichment and production APIs.",
      "Delivered a 400% revenue uplift by architecting and launching a new API-first data product, managing the lifecycle from data ingestion to monetization.",
      "Increased operational efficiency by 500% with predictive models and automated, self-service analytics dashboards.",
      "Architected a cloud data platform that supported a 400% user base increase without performance degradation.",
      "Automated over 90% of manual data processing with Playwright scrapers and ETL jobs.",
    ],
  },
  {
    title: "Director of Innovation",
    company: "Absolute Caregivers, LLC",
    duration: "Mar 2022 – Present",
    details: [
      "Lead the technology agenda and own the intake process, combining strategy with day-to-day operating responsibility.",
      "Architected an overhaul of intake and data-management infrastructure that enabled a 400% increase in patient-base capacity.",
      "Led quarterly business intelligence presentations and established KPIs, data governance, and reporting as the operating source of truth.",
    ],
  },
  {
    title: "Lead Data Analyst",
    company: "Ability Home Health LLC",
    duration: "Mar 2022 – Present",
    details: [
      "Organize healthcare operations data, look for patterns, and turn the findings into reports leadership can use.",
      "Support operating decisions with analysis across the data sources the business already runs on.",
    ],
  },
  {
    title: "GPU & Server Hardware",
    company: "Megagrid",
    duration: null,
    details: ["GPU and server hardware business focused on high-end compute hardware."],
  },
  {
    title: "Data Integrity Analyst",
    company: "Custom Concrete",
    duration: "Nov 2021 – Mar 2022",
    details: [
      "Analyzed cross-department sales, marketing, and finance data for performance trends and operating improvements.",
      "Presented quarterly projections and recurring findings to executive management.",
    ],
  },
  {
    title: "Residential Project Coordinator",
    company: "Custom Concrete",
    duration: "Mar 2020 – Nov 2021",
    details: [
      "Managed new-home construction projects valued at up to $15M, using schedule, cost, and status reporting to keep delivery visible.",
      "Introduced Microsoft Project for timelines, resources, and cost tracking.",
    ],
  },
  {
    title: "Director Online Sales",
    company: "Amazon",
    duration: "Jun 2017 – Mar 2022",
    details: [
      "Built and scaled an e-commerce business, including a quarter above $50,000 in revenue.",
      "Used PPC, keyword research, and competitive analysis to decide what to sell and how to price the work.",
    ],
  },
];

export const sideVenture = {
  title: "CEO & Founder",
  company: "Riley Investment Group LLC",
  duration: "Feb 2026 – Present",
  details: [
    "Side venture: CEO of a hardware and infrastructure-as-a-service business.",
    "Founded and operate an Indianapolis computer-hardware reseller selling through an eBay store and a direct storefront.",
    "Stock and sell SSDs from owned inventory, and fulfill additional catalog through distributor dropship from TD SYNNEX and D&H.",
    "Source and sell high-end GPUs and servers, and run the catalog, checkout, and operations systems behind the business.",
  ],
};
