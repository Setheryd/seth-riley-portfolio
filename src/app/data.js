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
    name: "RIG storefront",
    href: "https://www.rileyinvestmentgroup.com",
    description:
      "Riley Investment Group storefront built with Next.js and Stripe Checkout for direct hardware sales.",
    tags: ["Next.js", "Stripe", "E-commerce"],
    isPrivate: false,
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
    category: "Platform & Reliability",
    items: [
      "Linux",
      "Docker",
      "GitHub Actions CI",
      "DigitalOcean",
      "Azure (Container Apps, Data Factory)",
      "Tailscale",
      "Observability",
      "Cron / scheduled jobs",
      "Bash Scripting",
      "Oracle Cloud (OCI)",
      "Git",
    ],
  },
  {
    category: "Data Engineering & Warehousing",
    items: [
      "Python (Pandas, PySpark)",
      "SQL",
      "PostgreSQL / Alembic",
      "ETL / ELT",
      "Oracle",
      "Snowflake",
      "Data Architecture",
      "Data Modeling",
      "Data Governance",
    ],
  },
  {
    category: "Backend & API Development",
    items: [
      "Flask",
      "FastAPI",
      "Node.js",
      "Express.js",
      "REST APIs",
      "Webhooks",
      "Nginx",
      "API Design & Security",
      "Microservices",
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
      "LangChain",
    ],
  },
  {
    category: "Frontend & Visualization",
    items: [
      "Next.js",
      "Vue.js",
      "React",
      "JavaScript/TypeScript",
      "Electron",
      "Tableau",
      "Power BI",
      "Metabase",
      "DAX",
    ],
  },
  {
    category: "Currently learning",
    items: ["Kubernetes (learning)", "Terraform (learning)"],
  },
];

export const experience = [
  {
    title: "CEO & Founder",
    company: "Riley Investment Group LLC",
    duration: "Feb 2026 – Present",
    details: [
      "Founded and operate an Indianapolis computer-hardware reseller selling through an eBay store and a direct storefront.",
      "Stock and sell SSDs from owned inventory, and fulfill additional catalog through distributor dropship from TD SYNNEX and D&H.",
      "Source and sell high-end GPUs and servers, and run the catalog, checkout, and operations systems behind the business.",
    ],
  },
  {
    title: "Director of Data Engineering & AI Solutions",
    company: "Acceling Software LLC",
    duration: "July 2024 - Present",
    details: [
      "Spearheaded a multi-disciplinary engineering team to architect and deploy end-to-end data solutions, transforming raw data into monetizable API products.",
      "Engineered a cloud data platform on Azure and OCI that successfully supported a 400% user base increase without performance degradation.",
      "Delivered a 400% revenue uplift by launching a new API-first data product, managing the entire lifecycle from data ingestion to monetization.",
      "Automated over 90% of manual data processing by deploying a fleet of resilient Playwright scrapers and ETL jobs.",
    ],
  },
  {
    title: "GPU & Server Hardware",
    company: "Megagrid",
    duration: null,
    details: [
      "GPU and server hardware business focused on high-end compute hardware.",
    ],
  },
  {
    title: "Director of Innovation and Intake",
    company: "Absolute Caregivers, LLC",
    duration: "Mar 2022 – Present",
    details: [
      "Architected and executed a complete overhaul of the patient intake and data management infrastructure, enabling a 400% increase in patient base capacity.",
      "Championed the company's innovation strategy, deploying new technologies like predictive analytics and process automation tools.",
      "Led quarterly, company-wide business intelligence presentations, translating complex performance metrics into actionable insights for executive leadership.",
      "Developed and governed the enterprise data strategy, establishing KPIs and data governance policies.",
    ],
  },
  {
    title: "Lead Data Analyst",
    company: "Ability Home Health LLC",
    duration: "Mar 2022 – Present",
    details: [
      "Analyzed large-scale healthcare datasets to optimize business operations, contributing to a 15% increase in operational efficiency.",
      "Developed and maintained Tableau dashboards for executive reporting on key healthcare metrics.",
    ],
  },
  {
    title: "Data Integrity & Project Coordination",
    company: "Custom Concrete",
    duration: "Mar 2020 – Mar 2022",
    details: [
      "Managed construction projects valued at up to $15M, leveraging MS Project to track timelines, analyze costs, and improve estimate accuracy.",
      "Analyzed cross-departmental datasets (Sales, Finance) to identify performance trends and provide data-driven recommendations.",
    ],
  },
];
