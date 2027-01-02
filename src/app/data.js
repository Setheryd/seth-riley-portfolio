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
  email: "seth.riley@comcast.net",
  seeking: "Seeking: SRE, Platform Infrastructure, Austin/Bastrop TX, open to relocation",
};

// About / mission copy lives here so later LinkedIn source material can be dropped in
// without touching layout components.
export const mission = {
  heading: "About",
  paragraphs: [
    "I came up from analyst to developer. I do not just query the database; I design and build the data warehouse itself. I do not just read an API; I engineer the service that serves it, and I stay with the system after it ships.",
    "I take ownership of the entire data lifecycle, from ingestion and warehousing through APIs, automation, and the infrastructure that has to stay up. The outcomes I care about are measurable: on LinkedIn I report a 400% revenue uplift from an API-first data product, a 500% increase in operational efficiency, a platform that supported 400% user growth, and more than 90% of manual processing automated.",
    "I want that same ownership on platform infrastructure: reliable systems for ambitious hardware, with gates, alerts, and recovery paths that still work when people depend on them. I am seeking SRE, Platform Infrastructure work in Austin or Bastrop, Texas, and I am open to relocation.",
    "The longer aim is to expand the scope and scale of consciousness. Reliable infrastructure is how ambitious work keeps going long enough to matter.",
  ],
};

export const impact = [
  { value: "400%", label: "revenue uplift from an API-first data product" },
  { value: "500%", label: "operational efficiency, as reported on LinkedIn" },
  { value: "400%", label: "user growth supported without performance degradation" },
  { value: "90%+", label: "manual data processing automated" },
];

export const srePractice = [
  {
    title: "SLO and error-budget thinking",
    detail:
      "I treat reliability as a budget: know what must stay healthy, watch the burn, and spend engineering time where the budget is actually being consumed.",
  },
  {
    title: "Monitoring and alerting",
    detail:
      "Distributor and market-data pollers raise Discord alerts. APIs expose health checks. The point is to see failure before a person has to go looking for it.",
  },
  {
    title: "Incident response and blameless review",
    detail:
      "When something breaks, the useful record is what happened, what the system did, and what will change. The review is about the system, not a person.",
  },
  {
    title: "Runbooks and cutover docs",
    detail:
      "Scheduled jobs, migrations, and publish gates need a written path: how to run them, how to stop them, and how to cut over without guessing.",
  },
  {
    title: "Safety gates",
    detail:
      "Procurement automation stays in DRY_RUN by default, with live-purchase gating. The publish guard refuses unsafe listings and writes a refusal record instead of shipping the mistake.",
  },
  {
    title: "Hybrid infrastructure",
    detail:
      "DigitalOcean droplets, on-prem Windows and Linux servers, a Tailscale mesh, Postgres with Alembic migrations, Docker, and GitHub Actions CI.",
  },
];

export const fitMatrix = [
  { requirement: "Linux", evidence: "Platform work on Linux hosts, containers, and scheduled jobs.", status: "In practice" },
  { requirement: "Networking", evidence: "Tailscale mesh across on-prem and cloud services.", status: "In practice" },
  { requirement: "Automation", evidence: "Pollers, cron supervisors, and gated procurement jobs.", status: "In practice" },
  { requirement: "Observability", evidence: "Health checks, job alerts, and operational monitors.", status: "In practice" },
  { requirement: "Databases", evidence: "Postgres schemas and Alembic migrations for operational data.", status: "In practice" },
  { requirement: "CI/CD", evidence: "GitHub Actions CI on warehouse and policy changes.", status: "In practice" },
  { requirement: "On-call habits", evidence: "Alerting, dry-run defaults, and written recovery paths.", status: "In practice" },
  { requirement: "Python scripting", evidence: "Pipelines, APIs, and automation in Python.", status: "In practice" },
  {
    requirement: "Kubernetes",
    evidence: "Actively building. Upcoming demo: k3s with Prometheus and Grafana.",
    status: "Actively building",
  },
  {
    requirement: "Terraform",
    evidence: "Actively building. Upcoming demo: Terraform for the k3s reliability lab.",
    status: "Actively building",
  },
];

export const commitStats = {
  yearLabel: "2,100+ commits in 2026",
  yearValue: 2100,
  allTimeLabel: "5,000+ commits all-time",
  allTimeValue: 5000,
  footnote: "GitHub, default branches, as of Jan 2027",
};

export const homeLab = {
  heading: "The stack",
  summary:
    "A hybrid home lab and work mesh. Sentinel is the always-on home server. Pilot is the main workstation. AccelingPC is the always-on on-prem work server. A DigitalOcean droplet runs the pollers. Tailscale connects them. Names below are friendly labels only.",
  mesh: "Tailscale mesh",
  nodes: [
    {
      id: "sentinel",
      name: "Sentinel",
      role: "Always-on home server",
      detail:
        "Linux and Windows host for the Postgres database, MCP servers, and scheduled jobs.",
      asset: "/assets/models/sentinel.glb",
      motif: "Server rack",
    },
    {
      id: "pilot",
      name: "Pilot",
      role: "Main workstation",
      detail: "Primary Windows workstation for day-to-day engineering.",
      asset: "/assets/models/tower.glb",
      motif: "Desktop tower",
    },
    {
      id: "accelingpc",
      name: "AccelingPC",
      role: "On-prem work server",
      detail: "Always-on on-prem server for Acceling platform work.",
      asset: "/assets/models/accelingpc.glb",
      motif: "CPU",
    },
    {
      id: "droplet",
      name: "Droplet",
      role: "Cloud pollers",
      detail: "DigitalOcean droplet that runs distributor and market-data pollers.",
      asset: "/assets/models/droplet.glb",
      motif: "Network switch",
    },
  ],
};

export const assetSlots = {
  headshot: "/assets/headshot.webp",
  headshotAvif: "/assets/headshot.avif",
  heroRender: "/assets/hero-render.webp",
  labLoop: "/assets/lab-loop.mp4",
  labPoster: "/assets/lab-poster.webp",
};

export const modelCredits = [
  {
    name: "Server Rack",
    author: "vinish.dev",
    license: "CC BY 4.0",
    source: "https://vinish.dev/free-3d-models/server-room",
    usedFor: "Sentinel",
    note: "Optimized with meshopt and WebP textures.",
  },
  {
    name: "Graphics Card",
    author: "Mint",
    license: "CC0 1.0",
    source: "https://mint.gg/free-3d-models/graphics-card",
    usedFor: "Pilot",
    note: "Optimized with meshopt and WebP textures.",
  },
  {
    name: "CPU Processor Chip",
    author: "Mint",
    license: "CC0 1.0",
    source: "https://mint.gg/free-3d-models/cpu-processor-chip",
    usedFor: "AccelingPC",
    note: "Optimized with meshopt and WebP textures.",
  },
  {
    name: "computer_desktop_tower_a01",
    author: "NVIDIA SimReady Assets",
    license: "CC BY 4.0",
    source: "https://huggingface.co/datasets/nvidia/simready-assets",
    usedFor: "Pilot and the anamorphic reveal",
    note: "Converted from OpenUSD to GLB, decimated, and compressed.",
  },
  {
    name: "Network Switch",
    author: "vinish.dev",
    license: "CC BY 4.0",
    source: "https://vinish.dev/free-3d-models/server-room",
    usedFor: "Droplet",
    note: "Optimized with meshopt and WebP textures.",
  },
];

export const accelingPlatform = {
  role: "Director of Data Engineering & AI Solutions",
  company: "Acceling Software LLC",
  summary:
    "As Director of Data Engineering & AI Solutions, I orchestrated the whole Acceling platform and team. My scope covered data engineering, software engineering, data design, and AI solutions. The writeups stay high-level because the repositories are private.",
  flow: [
    {
      id: "onprem",
      label: "On-prem worker",
      detail: "Dedicated workstation app that runs listing and automation scripts.",
    },
    {
      id: "cron",
      label: "Cron / ingest",
      detail: "Scheduled jobs that feed AutoSync over HTTP, with supervision and alerting.",
    },
    {
      id: "api",
      label: "AutoSync API",
      detail: "FastAPI backend for the multi-company operations dashboard.",
    },
    {
      id: "dash",
      label: "AutoSync dashboard",
      detail: "Next.js multi-company interface with proxy routing, APIs, and charts.",
    },
    {
      id: "aidgent",
      label: "AiDGENT",
      detail: "Scheduling web app plus a FastAPI document-parsing service.",
    },
  ],
  repos: [
    {
      name: "Autosync",
      stack: "JavaScript · Next.js",
      role: "Orchestrated",
      description:
        "Multi-company dashboard on a cloud database, using proxy routing, APIs, and charts. The Next.js app serves separate company workflows with Microsoft Entra ID sign-in.",
    },
    {
      name: "AutoSync-API",
      stack: "Python · FastAPI",
      role: "Orchestrated",
      description:
        "FastAPI backend for the AutoSync platform, with authenticated routes, health checks, audit logging, and database migrations.",
    },
    {
      name: "Autosync-Cron",
      stack: "Python",
      role: "Orchestrated",
      description:
        "Windows-friendly scheduled jobs that feed AutoSync over HTTP. A supervisor runs long-running, interval, and calendar jobs, with an ops monitor and failure alerts.",
    },
    {
      name: "AiDGENT",
      stack: "JavaScript · Next.js",
      role: "Orchestrated",
      description:
        "Web application for service scheduling and Notice of Action document workflows, including PDF intake, schedule generation, and eligibility checks.",
    },
    {
      name: "AiDGENT-API",
      stack: "Python · FastAPI",
      role: "Orchestrated",
      description:
        "Document-parsing API that extracts structured data from PDFs. Deployed as a containerized FastAPI service behind an API gateway.",
    },
    {
      name: "Acceling-Software",
      stack: "TypeScript · Next.js",
      role: "Orchestrated",
      description:
        "Acceling Software product and marketing site. Public site: accelingsoftware.com.",
      href: "https://www.accelingsoftware.com/",
    },
    {
      name: "Acceling_Software_on_prem_workstation",
      stack: "Python",
      role: "Built / directed",
      description:
        "On-prem workstation app that runs Absolute Caregivers listing and automation scripts, with a guardian process and local monitor.",
    },
    {
      name: "serverless_acceling_software_api_router",
      stack: "Next.js · Neon Postgres",
      role: "Built",
      description:
        "Next.js serverless API architecture connected to Neon serverless Postgres.",
    },
  ],
};

export const rigPlatform = {
  company: "Riley Investment Group LLC",
  role: "CEO · side venture",
  summary:
    "A side venture alongside the engineering career. Riley Investment Group is a hardware and infrastructure-as-a-service business. The systems behind it are the reliability work: pollers, a Postgres warehouse, market-data sync, a publish guard, and gated automation.",
  systems: [
    {
      name: "Distributor pollers",
      detail: "Price and availability checks with Discord alerts and gated purchasing that stays in DRY_RUN by default.",
    },
    {
      name: "Postgres warehouse",
      detail: "Operational schema and Alembic migrations for merchandise, dropship, and sync state.",
    },
    {
      name: "eBay market-data sync",
      detail: "Quota-aware market-data sync that lands results in the warehouse.",
    },
    {
      name: "Publish guard",
      detail: "Fail-closed pre-publish policy check that refuses unsafe listings and records the refusal.",
    },
    {
      name: "Gated automation",
      detail: "Procurement jobs that stay behind dry-run and human approval gates.",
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
    description: "Personal project that identifies and values Pokémon cards from an image using public APIs and OCR.",
  },
  {
    name: "ClearChromeCache",
    href: "https://github.com/Setheryd/ClearChromeCache",
    isPrivate: false,
    description: "Chrome extension that clears browser cache on a user-defined interval.",
  },
  {
    name: "Adhere-API",
    isPrivate: true,
    description: "API for automated healthcare eligibility status checks.",
  },
  {
    name: "Adhere-WebApp",
    isPrivate: true,
    description: "Web app for automated compliance workflows.",
  },
  {
    name: "Visit-Note-Generation",
    isPrivate: true,
    description: "Python system that generates visit notes from source data.",
  },
  {
    name: "PrivatePayLTSS",
    isPrivate: true,
    description: "Private-pay client portal with authentication and Stripe payments.",
  },
  {
    name: "serverless_acceling_software_api_router",
    isPrivate: true,
    description: "Next.js serverless API connected to Neon Postgres.",
  },
  {
    name: "RileyInvestmentGroupVM",
    isPrivate: true,
    description: "Virtual-machine data engine that populates a warehouse.",
  },
  {
    name: "ShortQRL",
    isPrivate: true,
    description: "API for QR codes and short links.",
  },
  {
    name: "Pavillio-EMR-API",
    isPrivate: true,
    description: "Integration that reads and writes EMR records through an exposed API.",
  },
  {
    name: "Waiver-Eligibility-Status",
    isPrivate: true,
    description: "Python project for waiver eligibility status checks.",
  },
  {
    name: "forms.absolutecaregivers.com",
    isPrivate: true,
    description: "Employee form app for questionnaire submission.",
  },
  {
    name: "forms.abilityhomehealthservices.com",
    isPrivate: true,
    description: "Tokenized form app with automated email links.",
  },
  {
    name: "riley-realty",
    isPrivate: true,
    description: "Real-estate web project.",
  },
  {
    name: "multifamily",
    isPrivate: true,
    description: "Multifamily deal finder for a real-estate portfolio.",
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
      "Sentinel, Pilot, AccelingPC, and a DigitalOcean droplet running Docker services, Postgres, and scheduled jobs, connected over a Tailscale mesh.",
    tags: ["Docker", "Windows", "Linux", "Tailscale", "DigitalOcean"],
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
      "The core intelligent agent platform for Acceling Software. A Python-based project for automation, data extraction, and processing.",
    tags: ["Python", "Machine Learning", "Automation", "Tcl"],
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
      "The primary web application for Acceling Software, developed to deliver a wide range of business solutions using modern web technologies.",
    tags: ["JavaScript", "CSS", "HTML", "Full-Stack"],
    isPrivate: true,
  },
];

export const websites = [
  {
    name: 'Acceling Software',
    href: 'https://www.accelingsoftware.com/',
    description: 'A software solutions provider specializing in automation and data engineering.',
    pages: [
      { name: 'Home', image: '/acceling-home1.webp' },
      { name: 'Aidgent', image: '/aidgent 1.webp' },
      { name: 'Adhere', image: '/adhere 1.webp' },
      { name: 'Release Notes', image: '/release 1.webp' },
    ],
  },
  {
    name: 'Absolute Caregivers',
    href: 'https://absolutecaregivers.com/',
    description: 'A home healthcare agency providing compassionate and professional care.',
    pages: [
      { name: 'Home', image: '/absolute 1.webp' },
      { name: 'Services', image: '/absolute 2.webp' },
      { name: 'VIP Care', image: '/absolute 3.webp' },
      { name: 'Careers', image: '/absolute 4.webp' },
      { name: 'South Bend', image: '/absolute 5.webp' },
      { name: 'Blog', image: '/absolute 6.webp' },
    ],
  },
  {
    name: 'Ability Home Health',
    href: 'https://abilityhomehealthservices.com/',
    description: 'A trusted provider of in-home health services.',
    pages: [
      { name: 'Home', image: '/ability 1.webp' },
      { name: 'Page 2', image: '/ability 2.webp' },
      { name: 'Page 3', image: '/ability 3.webp' },
    ],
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
      "Apache Spark",
      "Data Architecture",
      "Data Modeling",
      "Data Warehousing",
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
      "Next.js",
      "React",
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
    items: ["Tableau", "Power BI", "Metabase", "DAX", "Data Visualization"],
  },
  {
    category: "Currently learning",
    items: ["Kubernetes (actively building)", "Terraform (actively building)"],
  },
];

export const experience = [
  {
    title: "Director of Data Engineering & AI Solutions",
    company: "Acceling Software LLC",
    duration: "July 2024 - Present",
    details: [
      "Scope: data engineering, software engineering, data design, and AI solutions.",
      "Architected and deployed end-to-end data solutions, from ingestion and cloud warehousing to production APIs.",
      "On LinkedIn: delivered a 400% revenue uplift by launching an API-first data product, from ingestion to monetization.",
      "On LinkedIn: increased operational efficiency by 500% with predictive models and self-service analytics.",
      "On LinkedIn: the cloud data platform supported a 400% user base increase without performance degradation.",
      "On LinkedIn: automated over 90% of manual data processing with Playwright scrapers and ETL jobs.",
    ],
  },
  {
    title: "Director of Innovation and Intake",
    company: "Absolute Caregivers, LLC",
    duration: "Mar 2022 – Present",
    details: [
      "Overhauled patient intake and data management infrastructure, enabling a 400% increase in patient base capacity.",
      "Led the technology agenda, including predictive analytics and process automation.",
      "Established KPIs, data governance policies, and the reporting framework used for operational decisions.",
    ],
  },
  {
    title: "Lead Data Analyst",
    company: "Ability Home Health LLC",
    duration: "Mar 2022 – Present",
    details: [
      "Organized healthcare datasets, analyzed operations, and reported findings for management decisions.",
    ],
  },
  {
    title: "Data Integrity Analyst",
    company: "Custom Concrete",
    duration: "Nov 2021 – Mar 2022",
    details: [
      "Analyzed cross-departmental sales, marketing, and finance data and presented findings to executive management.",
    ],
  },
  {
    title: "Residential Project Coordinator",
    company: "Custom Concrete",
    duration: "Mar 2020 – Nov 2021",
    details: [
      "Managed single-home construction projects valued at up to $15M, using Microsoft Project for timelines, cost, and delivery.",
    ],
  },
  {
    title: "Director Online Sales",
    company: "Amazon",
    duration: "Jun 2017 – Mar 2022",
    details: [
      "Built and scaled an e-commerce business, with more than $50,000 in revenue in a single quarter.",
    ],
  },
  {
    title: "CEO & Founder",
    company: "Riley Investment Group LLC",
    duration: "Feb 2026 – Present",
    details: [
      "Side venture: hardware and infrastructure-as-a-service, kept separate from the engineering career.",
      "Operate the reliability systems behind the business: distributor pollers, a Postgres warehouse, market-data sync, a publish guard, and gated automation.",
    ],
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
  "Triggering Zaps with Webhooks",
  "SQL (Sololearn)",
  "Python Core (Sololearn)",
  "DAX (Enterprise DNA)",
  "Analyzing and Visualizing Data with Microsoft Power BI",
  "OSHA 10",
];
