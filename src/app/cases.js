export const architectureCaption =
  "Agency staff reach a Next.js web tier on Azure Container Apps. A server-side proxy calls FastAPI through API Management. The API reads PostgreSQL, Redis, and Blob storage. On-prem workers run scheduled jobs, and a local copy of the production API image takes the heavy cron work.";

export const architectureLayers = [
  { id: "staff", label: "Agency staff", nodes: [
    { id: "staff", label: "Browsers", detail: "Staff sessions" },
    { id: "ext", label: "Chrome extension", detail: "EVV deep links" },
  ]},
  { id: "web", label: "Web tier", nodes: [
    { id: "web", label: "Production web", detail: "weekday capacity", env: "production" },
    { id: "webstg", label: "Staging web", detail: "scale to zero", env: "staging" },
    { id: "proxy", label: "API proxy", detail: "feature routes" },
  ]},
  { id: "edge", label: "Identity and edge", nodes: [
    { id: "entra", label: "Entra ID", detail: "MSAL sign-in" },
    { id: "apim", label: "API Management", detail: "prod and staging paths" },
  ]},
  { id: "api", label: "API and data layer", nodes: [
    { id: "api", label: "Domain routers", detail: "scheduling, billing, HR" },
    { id: "cronapi", label: "Cron endpoints", detail: "shared cron key" },
    { id: "hooks", label: "Webhooks", detail: "fax, EDI, mail" },
    { id: "alembic", label: "Alembic", detail: "per-database chains" },
  ]},
  { id: "data", label: "Data stores", nodes: [
    { id: "pg", label: "PostgreSQL", detail: "3 databases" },
    { id: "redis", label: "Managed Redis", detail: "private endpoint, L2" },
    { id: "blob", label: "Blob storage", detail: "documents and reports" },
  ]},
  { id: "workers", label: "On-prem automation", nodes: [
    { id: "sup", label: "Supervisor", detail: "watchdog and ops view" },
    { id: "jobs", label: "Scheduled jobs", detail: "intake, eligibility, sync" },
    { id: "localapi", label: "Local API image", detail: "heavy cron off the cloud app" },
  ]},
  { id: "ai", label: "AI services", nodes: [
    { id: "aid", label: "Document reading", detail: "AI link suggestions" },
    { id: "llm", label: "Managed LLM", detail: "report narratives" },
  ]},
  { id: "ops", label: "Delivery", nodes: [
    { id: "gh", label: "GitHub Actions", detail: "OIDC to Azure" },
    { id: "acr", label: "Container registry", detail: "images tagged by commit" },
    { id: "obs", label: "Observability", detail: "metrics, logs, traces" },
  ]},
];

export const architecturePaths = [
  { id: "signin", label: "Staff request", steps: ["staff", "entra", "web", "proxy", "apim", "api", "pg"] },
  { id: "cache", label: "Cached view", steps: ["staff", "web", "proxy", "apim", "api", "redis", "pg"] },
  { id: "cron", label: "Cron sync", steps: ["sup", "jobs", "localapi", "pg"] },
  { id: "intake", label: "Document intake", steps: ["blob", "hooks", "jobs", "aid"] },
  { id: "deploy", label: "Deploy", steps: ["gh", "acr", "web", "api"] },
];

export const accelingCases = [
  {
    id: "aca-migration",
    kicker: "Headline story",
    title: "Static Web Apps to Container Apps",
    credit: "I led the diagnosis, the container build, and the cutover.",
    body: "Staging Next.js deploys on Static Web Apps began failing on platform packaging limits: a zip near 250 MB and a warm-up timeout. An earlier staging build had also run out of memory near 2 GB. Production stayed up while staging moved first, then production ran in parallel until the same commit checked out on the new host. Rollback is a previous image tag.",
  },
  {
    id: "scale",
    kicker: "Cost and capacity",
    title: "Off-hours scale-to-zero",
    credit: "I architected the day and night scale profiles, and I directed the team that built the local cron-worker API.",
    body: "An October diagnostic counted 625 worker kills in 7 days on a 4 GiB API container. Weekdays keep a minimum of 1. Nights and weekends scale to zero and wake on HTTP. The night cooldown moved from 180 seconds to 600 seconds after open tabs caused repeated cold starts. No cost-savings figure is published.",
  },
  {
    id: "data-layer",
    kicker: "Data engineering",
    title: "API-layered data access",
    credit: "I directed the move from generic SQL-shaped endpoints to dedicated REST routes over SQLAlchemy models.",
    body: "The earlier client sent schema, table, and column payloads to generic query and write endpoints. The replacement path is a migration, a model, a service, a dedicated route, and a thin frontend caller. Writes move before reads. Deprecated generic access returns 410. The inventory counted 194 query call sites and 46 write call sites.",
  },
  {
    id: "alembic",
    kicker: "Database change control",
    title: "Multi-database schema versioning",
    credit: "I directed the team that built the Alembic base setup, and I led the later runner hardening.",
    body: "About 386 migration files version several PostgreSQL databases. The runner gained environment flags, a target banner, and staging support. After two forked-head incidents, a chain-integrity test checks the revision graph without a database.",
  },
  {
    id: "redis",
    kicker: "Performance",
    title: "Redis L2 cache with database fallback",
    credit: "I architected the shared cache and led the rollout.",
    body: "Overlapped-hours views were slow under repeated range queries. L2 sits behind the in-process cache and fails open. Production Redis uses a private endpoint, TLS, and public access disabled. L2 was enabled in production on December 15, 2026. No latency numbers are published.",
  },
  {
    id: "cron",
    kicker: "Automation reliability",
    title: "Cron fleet silent-failure detection",
    credit: "I owned the silent-run detection and operations logging.",
    body: "A job can exit 0 while logging errors. The supervisor runs as a Windows service, a watchdog restarts it, and silent-run detection promotes a clean exit to a failure when the job's telemetry shows errors. Run history is kept for 7 days.",
  },
  {
    id: "observability",
    kicker: "Measurement",
    title: "API observability",
    credit: "I led the observability work, including the latency views.",
    body: "Middleware records path, method, status, and response time, without request or response bodies. Admin views report p50, p95, and p99. Container output goes to Log Analytics, and OpenTelemetry was added for traces.",
  },
  {
    id: "hipaa",
    kicker: "Security",
    title: "HIPAA-aligned controls",
    credit: "I directed the team that built the transient logs, access controls, and CI credential changes.",
    body: "Transient logs keep operational metadata only: method, route, status, duration, and correlation identifiers. Request and response bodies are omitted, and prompt metrics keep aggregate counts rather than prompt text. Policy retains those transient logs for no more than 90 days. Application logs are kept for 30 days, and metric rows are reviewed quarterly against the same 90-day target. Sensitive identifiers are stored as ciphertext with a permission-gated reveal. CI moved from an expiring client secret to OIDC after that secret expired and broke deploys.",
  },
  {
    id: "ai",
    kicker: "AI pipelines",
    title: "Document suggestions and human review",
    credit: "I directed the document pipeline and the agent playbooks. Teammates committed the scan-in ladder and the Vertex AI routing.",
    body: "A Gemini Flash-Lite model, through Vertex AI, reads scanned documents and suggests links to the right person or record. The ladder is QR, then folder, then an AI suggestion, then human review. The AI never saves a link on its own. Prompt logs keep metadata only, and no PHI is logged. Agent playbooks verify the database target and forbid production writes without approval.",
  },
];
