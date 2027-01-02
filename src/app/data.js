// src/app/data.js
// Single source of truth for portfolio content.
// Public repo: keep descriptions high-level. No secrets, hostnames, IPs, or account data.

export const site = {
  name: "Seth Riley",
  title: "Data & Platform Engineer / Site Reliability",
  url: "https://www.seth-riley.com",
  linkedin: "https://www.linkedin.com/in/seth-riley/",
  resumePath: "/resume.pdf",
  email: "seth.riley@comcast.net",
  relocation: "Open to relocation: Austin, TX",
  seeking: "Seeking: SRE, Platform Infrastructure, Austin/Bastrop TX, open to relocation",
};

// Easy to edit. Later LinkedIn philosophy / character notes can replace these paragraphs.
export const mission = {
  title: "About",
  paragraphs: [
    "I came up from analyst to developer. I do not just query the database. I design and build the data warehouse itself, then the APIs and jobs that carry that data into production.",
    "I take ownership of the entire data lifecycle, from warehouse to API, and I stay with the system after it ships: health checks, alerts, cutovers, and a clear way back when something fails.",
    "The work I want next is platform infrastructure and site reliability. I want to build reliable systems for ambitious hardware, and to help expand the scope and scale of consciousness. Reliability is how that work stays alive long enough to matter.",
  ],
};

export const linkedinImpact = [
  "Delivered a 400% revenue uplift by architecting and launching a new API-first data product, managing the entire lifecycle from data ingestion to monetization.",
  "Increased operational efficiency by 500% by developing predictive models and creating automated, self-service analytics dashboards.",
  "Architected a cloud data platform that supported a 400% user base increase without performance degradation.",
  "Automated over 90% of manual data processing by deploying a fleet of resilient Playwright scrapers and ETL jobs.",
];

// Drop files into /public/assets using these paths. Missing files fall back to the procedural scene.
export const assetSlots = {
  headshot: { src: "/assets/headshot.webp", fallback: "bundled headshot" },
  heroRender: { src: "/assets/hero-render.webp", fallback: "procedural hero field" },
  heroLoop: { src: "/assets/hero-loop.mp4", fallback: "no video loop" },
  topologyLoop: { src: "/assets/topology-loop.mp4", fallback: "live three.js topology" },
  ogCard: { src: "/assets/og-card.png", fallback: "/og-card.png" },
  models: {
    sentinel: "/assets/models/server-rack.glb",
    pilot: "/assets/models/desktop-tower.glb",
    accelingPc: "/assets/models/cpu.glb",
    droplet: "/assets/models/graphics-card.glb",
  },
};

export const homeLab = {
  title: "The stack",
  summary:
    "A hybrid home lab and work mesh. Friendly names only. No addresses, ports, or secrets.",
  mesh: "Tailscale mesh",
  nodes: [
    {
      id: "sentinel",
      label: "Sentinel",
      kind: "Home server",
      detail:
        "Always-on home Linux/Windows server. Hosts the Postgres database, MCP servers, and scheduled jobs.",
      model: "/assets/models/server-rack.glb",
      position: [-2.4, 0.2, 0.4],
    },
    {
      id: "pilot",
      label: "Pilot",
      kind: "Workstation",
      detail: "Main Windows workstation. The daily machine for building and operating the systems.",
      model: "/assets/models/desktop-tower.glb",
      position: [0.2, -0.8, 1.6],
    },
    {
      id: "acceling-pc",
      label: "AccelingPC",
      kind: "On-prem work server",
      detail: "Always-on on-prem work server for Acceling operations.",
      model: "/assets/models/cpu.glb",
      position: [2.5, 0.35, 0.2],
    },
    {
      id: "droplet",
      label: "DigitalOcean droplet",
      kind: "Cloud pollers",
      detail: "DigitalOcean droplet that runs the pollers and related scheduled cloud jobs.",
      model: "/assets/models/graphics-card.glb",
      position: [0.1, 1.5, -1.5],
    },
  ],
  links: [
    ["sentinel", "pilot"],
    ["sentinel", "acceling-pc"],
    ["sentinel", "droplet"],
    ["pilot", "droplet"],
    ["acceling-pc", "droplet"],
    ["pilot", "acceling-pc"],
  ],
};

export const srePractice = [
  {
    title: "SLO and error-budget thinking",
    body: "I treat reliability as a budget, not a slogan. The goal is to know what “good enough” means for a service, watch how quickly that budget is spent, and slow risky change when the budget is thin.",
  },
  {
    title: "Monitoring and alerting",
    body: "Pollers and scheduled jobs report through Discord alerts. APIs expose health checks so a service can say whether it is alive, ready, and able to reach its dependencies.",
  },
  {
    title: "Incident response and blameless review",
    body: "When something breaks, the useful record is what happened, what we saw, what we changed, and what we will change next. The review is about the system, not a person.",
  },
  {
    title: "Runbooks and cutover docs",
    body: "Repeatable operations need written steps: how to start a worker, how to pause a job, how to cut over, and how to confirm the new path is healthy.",
  },
  {
    title: "Safety gates",
    body: "Purchase flows stay in dry-run unless a person opens the live path. A publish guard refuses unsafe listings and records the refusal instead of letting a bad publish through.",
  },
  {
    title: "Hybrid infrastructure",
    body: "The operating surface includes a DigitalOcean droplet, on-prem Windows and Linux servers, a Tailscale mesh, Postgres with Alembic migrations, Docker, and GitHub Actions CI.",
  },
];

export const fitMatrix = [
  { requirement: "Linux", evidence: "Day-to-day operation of Linux services, scheduled jobs, and container hosts.", status: "In practice" },
  { requirement: "Networking", evidence: "Tailscale mesh between on-prem and cloud services; API and proxy routing.", status: "In practice" },
  { requirement: "Automation", evidence: "Pollers, cron supervisors, and gated procurement workflows.", status: "In practice" },
  { requirement: "Observability", evidence: "Health checks, job monitors, Discord alerts, and failure review.", status: "In practice" },
  { requirement: "Databases", evidence: "Postgres schemas, Alembic migrations, and warehouse-style sync jobs.", status: "In practice" },
  { requirement: "CI/CD", evidence: "GitHub Actions CI on the systems I run and review.", status: "In practice" },
  { requirement: "On-call", evidence: "Alert-driven response, dry-run defaults, and written recovery steps.", status: "In practice" },
  { requirement: "Python scripting", evidence: "Python for APIs, pollers, migrations, and operational jobs.", status: "In practice" },
  {
    requirement: "Kubernetes",
    evidence: "Actively building. Upcoming demo: k3s with Prometheus and Grafana.",
    status: "Actively building",
    placeholder: true,
  },
  {
    requirement: "Terraform",
    evidence: "Actively building. Upcoming demo: Terraform for the same k3s observability stack.",
    status: "Actively building",
    placeholder: true,
  },
];

export const commitStats = {
  yearLabel: "2,100+",
  yearTarget: 2100,
  yearCaption: "commits in 2026",
  allTimeLabel: "5,000+",
  allTimeTarget: 5000,
  allTimeCaption: "commits all-time",
  footnote: "GitHub, default branches, as of Jan 2027",
};

export const accelingPlatform = {
  title: "Acceling Software platform",
  role: "Director of Data Engineering & AI Solutions",
  summary:
    "Seth Riley is Director of Data Engineering & AI Solutions at Acceling Software and team lead for the Autosync platform: a Next.js web tier, a FastAPI backend, on-prem automation, and AI document services. He directed delivery across the team repositories and committed 3,500+ of his own changes. The studies below are director-led team work, including implementations teammates committed under his oversight.",
  note: "Private platform. High-level only. No hostnames, credentials, or client records.",
  architectureCaption:
    "Agency staff reach the Next.js web tier on Azure Container Apps. The web tier proxies authenticated calls through API Management to FastAPI services on a VNet. Those services read and write PostgreSQL, Redis, and Blob storage. A dedicated Windows worker runs the job supervisor, scheduled jobs, and a local copy of the production API image. GitHub Actions builds images with OIDC, and day/night scale profiles keep the production API sized for the hour.",
  proof: [
    { value: "650+", label: "internal engineering docs" },
    { value: "3,500+", label: "Seth-authored commits across the Acceling platform repos" },
    { value: "2,100+", label: "commits in 2026" },
    { value: "Staging + prod", label: "environments on Azure Container Apps" },
  ],
  proofNote:
    "Doc count is a conservative public figure from the platform repositories. The 3,500+ figure is Seth’s own commits on default branches. He directed the rest of the team delivery on these repositories.",
  inventory: [
    { label: "Environments", detail: "Local Docker, staging, and production" },
    { label: "Hosting", detail: "Container Apps, API Management, PostgreSQL, Redis, Blob" },
    { label: "CI/CD", detail: "GitHub Actions with OIDC to Azure" },
    { label: "Compliance", detail: "HIPAA-aligned logging and access control" },
  ],
  timeline: [
    { when: "2024–2025", event: "On-prem automation workstation: ETL, scrapers, and scheduled jobs into PostgreSQL." },
    { when: "2025-07", event: "First working OCR extraction for intake documents." },
    { when: "2026-04", event: "VNet-connected Container Apps for the AI document API." },
    { when: "2026-05", event: "Daily Postgres dumps alongside Azure point-in-time restore." },
    { when: "2026-10", event: "Production API memory diagnostic and day/night Container Apps scale profiles." },
    { when: "2026-11", event: "OpenTelemetry on the API, and CI login moved to OIDC after a client secret expired." },
    { when: "2026-12", event: "Redis L2 cache, silent-run detection, and the Static Web Apps to Container Apps migration." },
  ],
  studies: [
    {
      id: "migration",
      kicker: "01 · Headline",
      title: "Static Web Apps to Container Apps",
      attribution: "Led and architected by Seth, with hands-on commits across the migration",
      problem:
        "After a large payroll and accounting merge, staging Static Web Apps hybrid Next.js deployments began failing on packaging limits: an Azure Functions zip ceiling near 250 MB, and warm-up timeouts. Earlier, the staging Next.js build had already run out of memory near 2 GB.",
      constraints:
        "Production had to stay up. Sign-in redirect URIs, custom domains, TLS, and GitHub environment secrets all had to move with the frontend. The API was already on Container Apps, so the web tier needed the same hosting pattern.",
      did: "Seth led the diagnosis: the failures were platform packaging limits. He directed and committed the standalone Next.js Docker image, the GitHub Actions workflow that authenticates to Azure with OIDC, and the staging and production frontend Container Apps in the same VNet environment as the API. Staging moved first. Production then ran in parallel: each main-branch push deployed to both the old host and the new Container App, and the same commit was checked on both through a deploy-version endpoint. A preview hostname allowed a full login smoke test before DNS moved. TLS was issued before cutover. After DNS moved, the Static Web Apps site was decommissioned and its workflows removed.",
      stack: "Next.js standalone output, multi-stage Docker image, Azure Container Registry, Container Apps, GitHub Actions with OIDC, managed certificate",
      outcome:
        "Production and staging frontends now run on Container Apps, and the Static Web Apps site is deleted. No public uptime or latency numbers are claimed.",
      sre: "Platform-limit diagnosis, a parallel-run migration, pre-staged TLS, smoke checks, a documented rollback, and cleanup after the old host was retired.",
      timeline: [
        { when: "2026-10-21", event: "Raised the Node heap after the staging Next.js build ran out of memory near 2 GB." },
        { when: "2026-12-16", event: "Standalone output, Dockerfile, and a manual Container Apps deploy workflow." },
        { when: "2026-12-23", event: "Staging Static Web Apps hybrid deploys failed on zip size and warm-up limits." },
        { when: "2026-12-24", event: "Staging frontend moved to Container Apps." },
        { when: "2026-12-28", event: "Production parallel deploy: old host and Container Apps served the same commit." },
        { when: "2026-12-29", event: "DNS cutover, then Static Web Apps decommissioned." },
      ],
      rollback:
        "Rollback is redeploying a previous image tag. During the parallel window, the same commit stayed available on the old host, so traffic could return there if the new frontend failed a smoke check.",
    },
    {
      id: "scale",
      kicker: "02 · Capacity",
      title: "Off-hours scale-to-zero",
      attribution: "Led the scale profiles. Directed the team that built the local cron-worker API.",
      problem:
        "The production API ran on a single memory-heavy Container App. An October diagnostic counted 625 worker crashes in 7 days from memory exhaustion. Heavy cron routes were among the slowest. Keeping the app warm around the clock also costs capacity that nights and weekends do not need.",
      constraints:
        "Staff traffic had to stay responsive during business hours. Background tabs poll on a multi-minute interval. Cron jobs still had to run when the cloud app was scaled down.",
      did: "Seth led the day and night capacity profiles: weekday daytime minimum of one replica and maximum of two, then nights and weekends at a minimum of zero with an HTTP scaler so the app wakes on demand. After open tabs caused repeated scale-to-zero flapping and slow cold starts, the night cooldown was raised. An hourly reconcile applies a profile only when live settings have drifted. When GitHub's own schedule dropped most hourly runs, an on-prem scheduled task began dispatching the workflow, with the GitHub cron kept as backup. He directed the team that built the local cron-worker API: a Docker copy of the production API image so heavy cron work could run on the on-prem worker instead of the cloud app, addressing the memory-exhaustion crashes.",
      stack: "Azure Container Apps scale rules, GitHub Actions workflow dispatch, Windows Task Scheduler, Docker Compose, registry image parity",
      outcome:
        "Day and night profiles are documented, with wake-on-demand outside business hours. No cost-savings figure is published here.",
      sre: "Capacity planning, autoscaling behavior, scheduler reliability, and a second trigger when the cloud cron proved unreliable.",
    },
    {
      id: "cutover",
      kicker: "03 · Release safety",
      title: "Parallel production cutover",
      attribution: "Owned and directed by Seth, including the earlier team staging foundations",
      problem:
        "A multi-company healthcare platform needed a safe way to promote the frontend, API, workers, and databases from a laptop to staging and then production, and a way back if a release failed.",
      constraints:
        "Staging and production needed separate apps, gateway paths, databases, and GitHub Environment secrets. Writes had to be checked against the intended database. Schema changes had to land before the API that depends on them.",
      did: "Seth directed the staging and production split and led the December Container Apps wiring. Local work runs in Docker Compose. Staging uses separate Container Apps, a staging gateway path, and staging databases that can be refreshed from snapshots. Production is a separate set of apps, paths, and databases. Deploy workflows verify the rollout. Guard scripts check the database target before a write. During the frontend cutover, the same commit was verified on the old host and the new Container App before DNS moved.",
      stack: "Docker Compose, staging and production Container Apps, API Management paths, GitHub Environments, deploy verification, database-target guards",
      outcome: "Three aligned environments are documented. No deployment-frequency metric is claimed.",
      sre: "Environment parity, promotion gates, same-commit verification, and rollback by image tag.",
    },
    {
      id: "alembic",
      kicker: "04 · Change control",
      title: "Alembic multi-database versioning",
      attribution: "Directed the team that built the Alembic setup. Led the migrate-wrapper hardening and the chain-integrity test.",
      problem:
        "Schema changes had to stay consistent across several PostgreSQL databases, across local, staging, and production, and across parallel feature branches.",
      constraints:
        "Each database needed its own revision chain. Branched heads had to merge. A staging database could not be stamped at a revision its branch did not contain.",
      did: "Seth directed the team that built the Alembic setup: one environment per database and a migrate wrapper that names the target before it runs. AutoSync-API holds about 386 migration files across the application databases. Merge revisions join branched heads. He led the later wrapper work: environment flags, a target banner, and staging support. After two real incidents — two branches numbering a migration off the same parent, and a staging database stamped at a missing revision — he led the chain-integrity test that checks the revision graph without a live database. He also led the strategy for moving the frontend off generic SQL-shaped endpoints onto dedicated REST routes, migrating writes before reads.",
      stack: "Alembic, PostgreSQL, migrate wrapper, chain-integrity test, dedicated REST routers",
      outcome: "Schema changes are versioned and repeatable, with a guard against forked chains. The endpoint migration is tracked by remaining generic call sites.",
      sre: "Database change management, deploy-time failure prevention, and a smaller blast radius when the client no longer owns the schema contract.",
    },
    {
      id: "redis",
      kicker: "05 · Performance",
      title: "Redis L2 cache with database fallback",
      attribution: "Architected and led the rollout",
      problem: "Overlapped-hours views were slow under repeated range queries.",
      constraints:
        "The cache had to fail open. A Redis outage could not take the view down. Staging and production needed a phased rollout, and the production cache had to stay on a private endpoint.",
      did: "Seth architected a shared Redis L2 cache behind the in-process L1 cache. On a miss or a Redis failure, the request falls back to L1 and then the database. Development uses local Compose Redis. Staging piloted the cache, then production used Azure Managed Redis through a private endpoint with TLS and public access disabled. The rollout switched L2 off and then on, and the as-built record captured that sequence. TTLs are configured in one place. A single node without high availability was chosen on cost; that trade-off is documented without a public price.",
      stack: "In-process L1 cache, Azure Managed Redis, private endpoint, TLS, Compose Redis for local work",
      outcome: "L2 was enabled in production in December 2026. No latency improvement number is claimed here.",
      sre: "Fail-open caching, private network access, and a rollout that can be reversed without taking the read path down.",
    },
    {
      id: "cron",
      kicker: "06 · Fleet reliability",
      title: "Cron fleet reliability",
      attribution: "Directed the supervisor fleet. Led the silent-run detection and cron ops logging.",
      problem:
        "Dozens of scheduled jobs run on a dedicated Windows workstation. A job can exit successfully while logging errors, which hides the failure.",
      constraints: "Jobs needed restart policy, a way to pause for maintenance, and alerts that fire on repeated failure rather than a single noisy line.",
      did: "Seth directed the supervisor that runs as a Windows service and starts jobs in long-running, interval, or cron modes, with restart and backoff. A watchdog scheduled task restarts the service if it stops, and honors a maintenance flag. Each job must emit an exit code and one parseable summary line. He led silent-run detection that promotes a successful exit to a failure when error counts, error lines, or tracebacks appear, with a noise allowlist. Run history is kept for seven days. Repeated failures alert to Teams and email. A local ops dashboard shows job health and can pause, run, or restart work.",
      stack: "Windows service supervisor, watchdog task, KPI log contract, silent-run detection, Teams and email alerts",
      outcome: "Jobs that exit cleanly while logging errors are treated as failures. Operators can see recent runs and recover a stopped supervisor.",
      sre: "Silent-failure detection, self-healing services, structured job telemetry, and alerting.",
    },
    {
      id: "observability",
      kicker: "07 · Observability",
      title: "API observability",
      attribution: "Owned the observability design and led the OpenTelemetry integration",
      problem: "Latency and error work needed request-level measurement, not only host metrics.",
      constraints: "Metrics and logs had to stay free of request and response bodies. Operators needed percentiles, slow routes, and noisy 404s.",
      did: "Seth directed request metrics for path, method, status, and response time. Admin monitoring endpoints report p50, p95, and p99, slow endpoints, and 404s grouped by normalized route. Cache hit and miss headers cover dashboard counters. Container stdout goes to Log Analytics. He led the Azure Monitor OpenTelemetry integration. A separate handling note covers PHI-safe metrics and logs.",
      stack: "Request metrics table, monitoring endpoints, Log Analytics, Azure Monitor OpenTelemetry",
      outcome: "Operators can inspect latency percentiles, slow routes, and grouped 404s. No public SLO numbers are claimed.",
      sre: "SLI-style latency measurement, error analysis, and logs that stay useful without storing sensitive payloads.",
    },
    {
      id: "hipaa",
      kicker: "08 · Security",
      title: "HIPAA security controls",
      attribution: "Directed the HIPAA-aligned controls. Led the move from an expiring CI secret to OIDC.",
      problem: "A regulated healthcare workload needed logging, secrets, and access control that default to the minimum necessary.",
      constraints: "Sensitive identifiers could not sit in plaintext on profile rows. CI could not depend on a secret that expires and breaks deploys. Email-domain checks had to be enforced on the server.",
      did: "Seth directed API logging that does not store request or response bodies, with a metrics kill switch. A sensitive-data vault keeps high-risk identifiers as application-level ciphertext, with only the last four digits on profile rows. Reveal is permission-gated and default-deny. Server-side domain allow-listing replaced a spoofable substring check. Staff sign in with Entra ID. Auth lanes stay separate for staff tokens, the gateway key, the cron key, and webhook secrets. Permission templates include column-level controls. He led the move from an expiring GitHub Actions client secret to OIDC federated credentials after that secret expired and broke deploys.",
      stack: "Entra ID, permission templates, application-level encryption, GitHub OIDC, PHI-minimized logging",
      outcome: "Sensitive values stay encrypted at rest in the application, reveal is gated, and CI no longer depends on a rotating client secret.",
      sre: "Least privilege, secrets lifecycle, and audit-friendly logging.",
    },
    {
      id: "extension",
      kicker: "09 · Staff tooling",
      title: "Internal Manifest V3 Chrome extension",
      attribution: "Led the implementation of the internal extension",
      problem:
        "Staff who opened a visit link from the dashboard landed on the EVV vendor's visit page, but that page does not open the edit screen from a URL, so staff had to search by hand.",
      constraints: "The extension had to restore the deep link after login, keep optional credentials in local extension storage only, and stay permission-gated per user.",
      did: "Seth led a Manifest V3 extension that detects the visit key and date, runs the same search the page uses, opens the edit screen, and restores the deep link after login. Optional login autofill stays in local extension storage. Admins can gate the feature per user. Distribution options are an unlisted store listing, a zip download, and enterprise force-install. The extension ships with unit, harness, and fleet tests plus a local mock page.",
      stack: "Chrome Manifest V3, enterprise policy distribution, unit and harness tests",
      outcome: "A dashboard link can land on the visit edit screen instead of a manual search. No usage metrics are claimed.",
      sre: "Less operational friction, a controlled rollout, and tests around a workflow staff repeat all day.",
    },
    {
      id: "agents",
      kicker: "10 · AI pipelines",
      title: "Agent-driven engineering and LLM pipelines",
      attribution: "Directed the AI pipelines and agent playbooks, with hands-on commits on OCR and the VNet deploy",
      problem: "Intake documents and quarterly narratives needed extraction and drafting, and engineering work needed guardrails before agents touched shared databases.",
      constraints: "Prompt logs could not store PHI. A failed narrative had to raise instead of returning blank output. Agents could not write to production without approval, and they had to verify the database target first.",
      did: "Seth led the first working OCR extraction for intake PDFs, then directed the document API onto VNet-connected Container Apps behind API Management, with post-deploy and security negative tests. LLM report narratives use typed schemas and evidence IDs. Failures raise. Prompt logs record metadata only. He directed agent playbooks that split work into one pull-request-sized task, require a database-target check, forbid production writes without his approval, and stop after two failed attempts.",
      stack: "FastAPI document API, OCR and LLM extraction, VNet Container Apps, API Management, agent playbooks",
      outcome: "Document extraction and narrative drafting run with explicit failure and logging rules. Agent work stays inside written safety gates.",
      sre: "Fail-closed automation, PHI-safe logs, and change control around agent-assisted engineering.",
    },
  ],
  nodes: [
    { id: "dashboard", label: "Dashboard", detail: "AutoSync UI" },
    { id: "api", label: "API", detail: "AutoSync API" },
    { id: "cron", label: "Cron / ingest", detail: "Autosync-Cron" },
    { id: "agent", label: "AI agent", detail: "AiDGENT" },
    { id: "onprem", label: "On-prem worker", detail: "Workstation app" },
    { id: "router", label: "Serverless router", detail: "Next.js + Postgres" },
    { id: "site", label: "Company site", detail: "Acceling-Software" },
  ],
  repos: [
    {
      id: "dashboard",
      name: "Autosync",
      org: "AccelingSoftware/Autosync",
      language: "JavaScript",
      role: "Led / directed",
      description:
        "Next.js multi-company operations dashboard. It talks to a cloud database through proxy routing and APIs, and presents the results as charts for healthcare operations teams.",
      tags: ["Next.js", "JavaScript", "Entra ID", "Charts", "Private"],
    },
    {
      id: "api",
      name: "AutoSync-API",
      org: "AccelingSoftware/AutoSync-API",
      language: "Python",
      role: "Led / architected",
      description:
        "FastAPI backend for the AutoSync dashboard. It handles authenticated API access, health checks, audit-oriented logging, database migrations, and containerized deployment.",
      tags: ["Python", "FastAPI", "Docker", "Alembic", "Private"],
    },
    {
      id: "cron",
      name: "Autosync-Cron",
      org: "AccelingSoftware/Autosync-Cron",
      language: "Python",
      role: "Led / directed",
      description:
        "Python job supervisor for long-running, interval, and scheduled work that feeds AutoSync over HTTP. It includes restart policy, failure alerts, and a local ops monitor.",
      tags: ["Python", "Scheduled jobs", "Windows", "Alerting", "Private"],
    },
    {
      id: "agent",
      name: "AiDGENT + AiDGENT-API",
      org: "AccelingSoftware/AiDGENT · AccelingSoftware/AiDGENT-API",
      language: "JavaScript / Python",
      role: "Led / architected",
      description:
        "AiDGENT is the Next.js application for scheduling workflows and document intake. AiDGENT-API is the FastAPI service that extracts structured data from PDF documents and runs in containers.",
      tags: ["Next.js", "FastAPI", "PDF parsing", "Docker", "Private"],
    },
    {
      id: "onprem",
      name: "On-prem workstation",
      org: "AccelingSoftware/Acceling_Software_on_prem_workstation",
      language: "Python",
      role: "Built / directed",
      description:
        "Python workstation app that runs the Absolute Caregivers listing and automation scripts, with a local monitor for the dedicated worker.",
      tags: ["Python", "On-prem", "Automation", "Monitor", "Private"],
    },
    {
      id: "router",
      name: "serverless_acceling_software_api_router",
      org: "Setheryd/serverless_acceling_software_api_router",
      language: "JavaScript",
      role: "Built",
      description:
        "Next.js serverless API router connected to Neon serverless Postgres through Prisma.",
      tags: ["Next.js", "Serverless", "PostgreSQL", "Prisma", "Private"],
    },
    {
      id: "site",
      name: "Acceling-Software",
      org: "AccelingSoftware/Acceling-Software",
      language: "TypeScript",
      role: "Led / directed",
      description:
        "TypeScript Next.js site for Acceling Software, covering the public company presence and related product pages.",
      tags: ["Next.js", "TypeScript", "Private"],
    },
  ],
};

export const sideVenture = {
  title: "Riley Investment Group",
  kicker: "Side venture",
  role: "CEO",
  summary:
    "A side venture, kept separate from the engineering career. Seth is CEO of Riley Investment Group, a computer-hardware business with an infrastructure-as-a-service orientation. The systems behind it are shown here as reliability work.",
  systems: [
    {
      name: "Distributor pollers",
      detail: "Scheduled pollers track distributor price and availability and alert when a run fails.",
    },
    {
      name: "Postgres warehouse",
      detail: "Postgres schema and Alembic migrations hold the operational data behind the venture.",
    },
    {
      name: "eBay market-data sync",
      detail: "A quota-aware sync writes marketplace comps into the warehouse.",
    },
    {
      name: "Publish guard",
      detail: "A fail-closed check refuses unsafe listings and records the refusal.",
    },
    {
      name: "Gated automation",
      detail: "Purchase flows stay in dry-run unless a person opens the live path.",
    },
  ],
};

export const personalRepos = [
  {
    name: "seth-riley-portfolio",
    href: "https://github.com/Setheryd/seth-riley-portfolio",
    isPrivate: false,
    description: "This public portfolio site.",
  },
  {
    name: "pokemon-card-analyzer",
    href: "https://github.com/Setheryd/pokemon-card-analyzer",
    isPrivate: false,
    description: "Identifies and values Pokémon cards from an image using public APIs and OCR.",
  },
  {
    name: "ClearChromeCache",
    href: "https://github.com/Setheryd/ClearChromeCache",
    isPrivate: false,
    description: "Clears Chrome cache on a set interval.",
  },
  {
    name: "VirtueBuy",
    href: "https://github.com/Setheryd/VirtueBuy",
    isPrivate: false,
    description: "Public TypeScript project on Seth’s GitHub.",
  },
  {
    name: "dwbminigames",
    href: "https://github.com/Setheryd/dwbminigames",
    isPrivate: false,
    description: "A collection of classic browser minigames.",
  },
  {
    name: "Adhere-API",
    href: null,
    isPrivate: true,
    description: "API for automated healthcare eligibility status checks.",
  },
  {
    name: "Adhere-WebApp",
    href: null,
    isPrivate: true,
    description: "Web app for automated compliance workflows.",
  },
  {
    name: "PrivatePayLTSS",
    href: null,
    isPrivate: true,
    description: "Private-pay client portal with login, service selection, and payments.",
  },
  {
    name: "Visit-Note-Generation",
    href: null,
    isPrivate: true,
    description: "Generates visit notes from source data using templates.",
  },
  {
    name: "Waiver-Eligibility-Status",
    href: null,
    isPrivate: true,
    description: "Python project for waiver eligibility status checks.",
  },
  {
    name: "Pavillio-EMR-API",
    href: null,
    isPrivate: true,
    description: "Integration layer for reading and writing EMR records through an exposed API.",
  },
  {
    name: "forms.absolutecaregivers.com",
    href: null,
    isPrivate: true,
    description: "Employee form app for submitting questionnaires.",
  },
  {
    name: "forms.abilityhomehealthservices.com",
    href: null,
    isPrivate: true,
    description: "Tokenized form app with time-limited links and automated email delivery.",
  },
  {
    name: "serverless_acceling_software_api_router",
    href: null,
    isPrivate: true,
    description: "Next.js serverless API router backed by Neon Postgres.",
  },
  {
    name: "RileyInvestmentGroupVM",
    href: null,
    isPrivate: true,
    description: "Virtual-machine data engine that populates a warehouse.",
  },
  {
    name: "riley-realty",
    href: null,
    isPrivate: true,
    description: "TypeScript real-estate site project.",
  },
  {
    name: "multifamily",
    href: null,
    isPrivate: true,
    description: "Multifamily deal finder for a real-estate portfolio.",
  },
  {
    name: "ShortQRL",
    href: null,
    isPrivate: true,
    description: "API for generating QR codes and shortening links.",
  },
  {
    name: "remix-of-pro-assist-app",
    href: null,
    isPrivate: true,
    description: "TypeScript application project.",
  },
  {
    name: "my-first-project",
    href: null,
    isPrivate: true,
    description: "Early GitHub starter project.",
  },
  {
    name: "Hello-World",
    href: null,
    isPrivate: true,
    description: "Early GitHub starter repository.",
  },
];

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
      "Acceling Software’s scheduling and document-intake application, paired with a Python API for PDF parsing and structured extraction. See the Acceling Software platform case study.",
    tags: ["Next.js", "FastAPI", "Automation", "Private"],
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
      "TypeScript Next.js site for Acceling Software. See the Acceling Software platform case study for the surrounding dashboard, API, cron, and on-prem systems.",
    tags: ["TypeScript", "Next.js", "Full-Stack"],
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
      "React.js",
      "Next.js",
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
      "Machine Learning",
      "NumPy",
    ],
  },
  {
    category: "BI & Visualization",
    items: ["Tableau", "Power BI", "Metabase", "DAX", "Data Visualization"],
  },
  {
    category: "Actively building",
    items: ["Kubernetes (actively building)", "Terraform (actively building)"],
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
    duration: "July 2024 - Present",
    details: [
      "Director of Data Engineering & AI Solutions. Scope covered data engineering, software engineering, data design, and AI solutions, and included orchestrating the Acceling platform and team.",
      "Spearheaded a multi-disciplinary engineering team to architect and deploy end-to-end data solutions, transforming raw data into monetizable API products.",
      "Engineered a cloud data platform on Azure and OCI that successfully supported a 400% user base increase without performance degradation.",
      "Delivered a 400% revenue uplift by launching a new API-first data product, managing the entire lifecycle from data ingestion to monetization.",
      "Increased operational efficiency by 500% by developing predictive models and automated, self-service analytics dashboards.",
      "Automated over 90% of manual data processing by deploying a fleet of resilient Playwright scrapers and ETL jobs.",
    ],
  },
  {
    title: "Director of Innovation",
    company: "Absolute Caregivers, LLC",
    duration: "Mar 2022 – Present",
    details: [
      "Architected and executed a complete overhaul of the patient intake and data management infrastructure, enabling a 400% increase in patient base capacity.",
      "Championed the company's innovation strategy, deploying predictive analytics and process automation tools.",
      "Led quarterly, company-wide business intelligence presentations for clinical staff and executive leadership.",
      "Developed and governed the enterprise data strategy, including KPIs and data governance policies.",
    ],
  },
  {
    title: "Lead Data Analyst",
    company: "Ability Home Health LLC",
    duration: "Mar 2022 – Present",
    details: [
      "Organized healthcare datasets and turned them into reports and visualizations for operational decisions.",
      "Supported data storage, sharing, and reporting practices used by healthcare operations.",
    ],
  },
  {
    title: "Data Integrity Analyst",
    company: "Custom Concrete",
    duration: "Nov 2021 – Mar 2022",
    details: [
      "Analyzed cross-departmental datasets across sales, marketing, and finance to identify performance trends.",
      "Presented quarterly projection reports and recurring findings to executive management.",
    ],
  },
  {
    title: "Residential Project Coordinator",
    company: "Custom Concrete",
    duration: "Mar 2020 – Nov 2021",
    details: [
      "Managed new single-home construction projects valued at up to $15M.",
      "Used Microsoft Project to track timelines, resources, and costs, and prepared status, risk, and purchasing reports.",
    ],
  },
  {
    title: "Director Online Sales",
    company: "Amazon",
    duration: "Jun 2017 – Mar 2022",
    details: [
      "Built and scaled a profitable e-commerce business with a data-driven sales strategy.",
      "Ran multi-channel digital marketing, including PPC and keyword analysis, and used market research for competitive analysis.",
    ],
  },
  {
    title: "CEO & Founder",
    company: "Riley Investment Group LLC",
    duration: "Feb 2026 – Present",
    sideVenture: true,
    details: [
      "Side venture, separate from the engineering career. CEO of a computer-hardware business.",
      "The operating systems behind it — pollers, the Postgres warehouse, marketplace sync, publish guard, and gated automation — are infrastructure and reliability work.",
    ],
  },
];
