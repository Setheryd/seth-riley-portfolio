export const accelingProof = [
  { value: "650+", label: "internal engineering docs" },
  { value: "3,500+", label: "commits by Seth across the Acceling platform repos" },
  { value: "2,100+", label: "commits in 2026" },
  { value: "2", label: "staging and production environments on Azure Container Apps" },
];

export const accelingInventory = [
  { label: "Environments", detail: "Local Docker, staging, and production" },
  { label: "Hosting", detail: "Container Apps, API Management, PostgreSQL, Redis, Blob" },
  { label: "Delivery", detail: "GitHub Actions with OIDC" },
  { label: "Compliance", detail: "HIPAA-aligned logging and access control" },
];

export const architectureCaption =
  "Agency staff reach a Next.js web tier on Azure Container Apps. A server-side proxy calls FastAPI through API Management. The API reads PostgreSQL, Redis, and Blob storage. On-prem workers run scheduled jobs, and a local copy of the production API image takes the heavy cron work. GitHub Actions builds images, and scale profiles, backups, and observability sit beside the request path.";

export const architectureLayers = [
  {
    id: "staff",
    label: "Agency staff",
    nodes: [
      { id: "staff", label: "Browsers / PWA", detail: "Staff sessions" },
      { id: "ext", label: "Chrome extension", detail: "EVV deep links" },
    ],
  },
  {
    id: "web",
    label: "Web tier",
    nodes: [
      { id: "web", label: "Production web", detail: "min 1 / max 3", env: "production" },
      { id: "webstg", label: "Staging web", detail: "scale to zero", env: "staging" },
      { id: "proxy", label: "API proxy", detail: "feature routes" },
    ],
  },
  {
    id: "edge",
    label: "Identity and edge",
    nodes: [
      { id: "entra", label: "Entra ID", detail: "MSAL sign-in" },
      { id: "apim", label: "API Management", detail: "prod and staging paths" },
    ],
  },
  {
    id: "api",
    label: "API tier",
    nodes: [
      { id: "api", label: "Domain routers", detail: "scheduling, billing, HR" },
      { id: "cronapi", label: "Cron endpoints", detail: "shared cron key" },
      { id: "hooks", label: "Webhooks", detail: "fax, EDI, mail" },
      { id: "alembic", label: "Alembic", detail: "per-database chains" },
    ],
  },
  {
    id: "data",
    label: "Data stores",
    nodes: [
      { id: "pg", label: "PostgreSQL", detail: "3 databases, prod and staging" },
      { id: "redis", label: "Managed Redis", detail: "private endpoint, L2" },
      { id: "blob", label: "Blob storage", detail: "documents and reports" },
    ],
  },
  {
    id: "workers",
    label: "On-prem automation",
    nodes: [
      { id: "sup", label: "Supervisor", detail: "watchdog and ops view" },
      { id: "jobs", label: "Scheduled jobs", detail: "intake, eligibility, sync" },
      { id: "localapi", label: "Local API image", detail: "heavy cron off the cloud app" },
      { id: "legacy", label: "ETL fleet", detail: "HTTP and HTML parsing" },
    ],
  },
  {
    id: "ai",
    label: "AI services",
    nodes: [
      { id: "aid", label: "Document parsing", detail: "OCR and extraction" },
      { id: "llm", label: "Managed LLM", detail: "report narratives" },
    ],
  },
  {
    id: "external",
    label: "External systems",
    nodes: [
      { id: "intake", label: "Intake documents", detail: "fax, mail, drives" },
      { id: "evv", label: "EVV vendor", detail: "visit sync" },
      { id: "emr", label: "EMR vendor", detail: "clinical export" },
      { id: "payers", label: "Payer rails", detail: "EDI over file transfer" },
      { id: "graph", label: "Microsoft Graph", detail: "mail and digests" },
    ],
  },
  {
    id: "ops",
    label: "Delivery and operations",
    nodes: [
      { id: "gh", label: "GitHub Actions", detail: "OIDC to Azure" },
      { id: "acr", label: "Container registry", detail: "images tagged by commit" },
      { id: "obs", label: "Observability", detail: "metrics, logs, traces" },
      { id: "backup", label: "Backups", detail: "PITR and daily dumps" },
      { id: "scale", label: "Scale profiles", detail: "hourly drift reconcile" },
    ],
  },
];

export const architecturePaths = [
  {
    id: "signin",
    label: "Staff request",
    steps: ["staff", "entra", "web", "proxy", "apim", "api", "pg"],
  },
  {
    id: "cache",
    label: "Cached view",
    steps: ["staff", "web", "proxy", "apim", "api", "redis", "pg"],
  },
  {
    id: "cron",
    label: "Cron sync",
    steps: ["sup", "jobs", "localapi", "pg"],
  },
  {
    id: "intake",
    label: "Document intake",
    steps: ["intake", "blob", "hooks", "jobs", "aid"],
  },
  {
    id: "deploy",
    label: "Deploy",
    steps: ["gh", "acr", "web", "api"],
  },
];

export const accelingCases = [
  {
    id: "aca-migration",
    kicker: "Headline story",
    title: "Static Web Apps to Container Apps",
    credit: "I led the diagnosis, the container build, and the cutover as director of the platform.",
    problem:
      "After a large payroll and accounting merge, staging Static Web Apps deployments of the Next.js frontend began failing. The failures were platform packaging limits: an Azure Functions zip near 250 MB, and a web-app warm-up timeout. Earlier, the staging Next.js build had run out of memory near 2 GB.",
    constraints:
      "Production had to stay up. Sign-in redirect URIs, custom domains, TLS, and GitHub environment secrets had to move with the app. The API was already on Container Apps, so the frontend needed to fit that same pattern.",
    action:
      "I led the team in treating the failures as platform limits, not a Next.js bug. Delivery included a standalone Next.js image, a deploy workflow that uses GitHub OIDC to Azure, and staging and production frontend apps in the same virtual network environment as the API. Staging moved first. Production then ran in parallel.",
    stack: "Next.js standalone, Docker, Azure Container Registry, Container Apps, GitHub Actions OIDC, managed TLS",
    outcome:
      "Staging and production frontends now run on Container Apps. The previous Static Web Apps hosting was decommissioned after the cutover. No uptime or latency figures are published here.",
    sre: "The useful part is the judgment: name the platform limit, move one environment first, and leave a rollback that does not depend on the old host.",
    timeline: [
      { when: "Oct 21, 2026", what: "Raised the staging Node heap after a build ran out of memory near 2 GB." },
      { when: "Dec 16, 2026", what: "Added standalone output, a Dockerfile, and a manual Container Apps deploy workflow." },
      { when: "Dec 23, 2026", what: "Staging Static Web Apps deploys failed on package size and warm-up limits." },
      { when: "Dec 24, 2026", what: "Moved the staging frontend to Container Apps." },
      { when: "Dec 28, 2026", what: "Stood up production Container Apps beside the existing host." },
      { when: "Dec 29, 2026", what: "Cut production over and decommissioned Static Web Apps." },
    ],
    rollback:
      "Rollback is a redeploy of a previous image tag. The parallel run kept the old host available until the same commit had been checked on the new one.",
  },
  {
    id: "scale-to-zero",
    kicker: "Cost and capacity",
    title: "Off-hours scale-to-zero",
    credit: "I architected the day and night scale profiles, and I directed the team that built the local cron-worker API.",
    problem:
      "The production API ran on one 4 GiB container. An October diagnostic counted 625 worker kills in 7 days, with memory near the limit. Heavy cron routes were among the slowest. Keeping the app warm around the clock also spends capacity when staff are offline.",
    constraints:
      "Business-hours traffic had to stay responsive. Background tabs poll on a timer. Scheduled jobs still had to run at night.",
    action:
      "I directed weekday daytime capacity to a minimum of 1 and a maximum of 2. Nights and weekends scale to zero and wake on HTTP. The night cooldown moved from 180 seconds to 600 seconds after open tabs caused repeated scale-down and 15 to 30 second cold starts. An hourly reconcile applies a profile only when live settings have drifted. GitHub's own schedule dropped runs, so an on-prem scheduled task now dispatches the workflow each hour, and the GitHub cron remains as a backup. I also directed the team that built the local cron-worker API: the workstation runs the production API image, and heavy cron jobs call that local copy instead of the cloud app.",
    stack: "Container Apps HTTP scaling, GitHub Actions workflow dispatch, Windows Task Scheduler",
    outcome:
      "The local cron-worker API addressed the memory exhaustion behind 625 worker crashes in 7 days. The scale settings and the scheduler fallback are in place. No cost-savings figure is published, because none was verified.",
    sre: "Autoscaling is only reliable if the scheduler that applies it is reliable, and if cooldown matches real client behavior.",
    note: "The local cron-worker API was committed by the team under my direction. The credit here is for leading that implementation, not for a solo build.",
  },
  {
    id: "cutover",
    kicker: "Release safety",
    title: "Parallel production cutover",
    credit: "I led the parallel deploy, the version check, and the rollback design.",
    problem:
      "Moving the production frontend needed a way to prove the new host served the same commit before DNS changed.",
    constraints:
      "Staff sign-in, the custom domain, and TLS had to keep working. The old host had to remain available until the new one was verified.",
    action:
      "Every main-branch push deployed to both the old host and the new Container App. A deploy-version endpoint reported the build id on each host, so the same commit could be compared. A preview address allowed a full login check before DNS moved. TLS was issued before the cutover.",
    stack: "Parallel deploys, preview address, managed certificate, deploy-version smoke endpoint",
    outcome:
      "Production traffic moved only after the new host matched the commit under test. Rollback stays a previous image tag.",
    sre: "Change safety is a comparison of the same artifact on two hosts, plus a rollback that does not require rebuilding.",
  },
  {
    id: "alembic",
    kicker: "Database change control",
    title: "Multi-database schema versioning",
    credit: "I directed the team that built the Alembic base setup, and I led the later runner hardening and chain-integrity check.",
    problem:
      "Schema changes had to stay consistent across several PostgreSQL databases, across local, staging, and production, and across parallel feature branches.",
    constraints:
      "Each database needs its own revision chain. A deploy must not assume the database is already at the revision the API expects.",
    action:
      "I led the implementation of environment flags, a target banner, and staging support on the migration runner. Merge revisions join branched heads. After two incidents on July 30, 2026, a chain-integrity test checks the revision graph without a database: two branches had numbered a migration from the same parent, and a staging database had been stamped at a revision its branch did not contain. The API repository holds about 386 migration files.",
    stack: "Alembic, PostgreSQL, migration runner, chain-integrity test",
    outcome:
      "Schema changes are versioned per database, and a forked chain fails a test before it reaches a deploy.",
    sre: "Database deploys fail closed when the revision graph is inconsistent.",
    note: "I also directed the parallel-migration strategy that moves the client off generic SQL-shaped endpoints and onto dedicated REST routes. Writes move before reads. Deprecated generic access returns 410 and points at the dedicated route. The inventory counted 194 query call sites and 46 write call sites.",
  },
  {
    id: "cron-fleet",
    kicker: "Automation reliability",
    title: "Cron fleet silent-failure detection",
    credit: "I owned the cron fleet reliability work, including silent-run detection and operations logging.",
    problem:
      "Dozens of scheduled jobs run on a dedicated Windows workstation. A job can exit 0 while logging errors, which hides the failure.",
    constraints:
      "Jobs run as long-running, interval, or calendar work. A stopped supervisor has to come back without a person watching the console.",
    action:
      "The supervisor runs as a Windows service, with restart policies and backoff. A watchdog restarts the service if it stops, and it honors a maintenance flag. Each job must emit an exit code and one parseable summary line. Silent-run detection promotes exit 0 to exit 1 when error counts, error lines, or tracebacks appear, with a noise allowlist. Run history is kept for 7 days. Repeated failures alert by chat and email.",
    stack: "Windows service supervisor, watchdog task, KPI log contract, run history, alerts",
    outcome:
      "A job that exits cleanly but logged errors is treated as a failure. The earlier heartbeat monitor and main-loop scheduler were part of the same directed automation work.",
    sre: "Exit code 0 is not success if the job's own telemetry says otherwise.",
  },
  {
    id: "observability",
    kicker: "Measurement",
    title: "API observability",
    credit: "I led the API observability work, including OpenTelemetry and the latency views.",
    problem:
      "Latency and error work needed request-level evidence, not only container logs.",
    constraints:
      "Metrics and logs must stay free of request and response bodies.",
    action:
      "Middleware records path, method, status, and response time. Admin endpoints report p50, p95, and p99, slow routes, and 404s grouped by normalized route. Cache hit and miss headers cover dashboard counters. Container output goes to Log Analytics. The team integrated Azure Monitor OpenTelemetry under that direction.",
    stack: "Request metrics, percentile endpoints, Log Analytics, OpenTelemetry",
    outcome:
      "Slow routes and noisy 404s can be ranked from recorded requests. No production latency numbers are published here.",
    sre: "An SLI needs a measurement path that does not store sensitive payloads.",
  },
  {
    id: "redis",
    kicker: "Performance",
    title: "Redis L2 cache with database fallback",
    credit: "I architected the shared Redis cache and led the rollout.",
    problem:
      "Overlapped-hours views were slow under repeated range queries.",
    constraints:
      "A cache outage must not take the view down. Staging and production needed separate rollout steps.",
    action:
      "I directed a shared Redis L2 cache behind the in-process cache. If Redis is unavailable, the request falls back to the in-process cache and then the database. Development uses local Redis. Production uses managed Redis on a private endpoint with TLS and public access disabled. The rollout switched L2 off, then on, and the as-built record notes that cross-replica verification was still open. TTLs are configured in one place. The architecture uses a single node without high availability.",
    stack: "In-process cache, Redis L2, private endpoint, TLS",
    outcome:
      "L2 was enabled in production on December 15, 2026. No latency numbers are published here.",
    sre: "Fail-open caching keeps a dependency from becoming an outage, and the fallback path has to be explicit.",
  },
  {
    id: "hipaa",
    kicker: "Security",
    title: "HIPAA-aligned controls",
    credit: "I directed the HIPAA-aligned controls, including the CI move to OIDC after an expiring secret broke deploys.",
    problem:
      "A healthcare operations platform needs logging, secrets, and access checks that do not depend on a client behaving well.",
    constraints:
      "Request bodies must not land in logs. Sensitive identifiers need a separate reveal path. Deploy credentials must not silently expire.",
    action:
      "API logging omits request and response bodies, and metrics can be switched off. Sensitive identifiers are stored as application ciphertext, with a permission-gated reveal. Email-domain checks run on the server. Staff sign-in uses Entra ID. Auth lanes are separate for staff, cron, and webhooks. I led the replacement of an expiring CI client secret with OIDC federated credentials after that secret expired and broke deploys.",
    stack: "Entra ID, permission templates, server-side allow lists, GitHub OIDC",
    outcome:
      "Deploys no longer depend on a client secret with an expiry date. Logging stays minimized.",
    sre: "A credential with an expiry is an availability risk as well as a security risk.",
  },
  {
    id: "extension",
    kicker: "Staff workflow",
    title: "Internal Chrome extension",
    credit: "I led the Manifest V3 extension from the visit-link problem through tests and distribution.",
    problem:
      "Staff who opened a visit link from the dashboard landed on the EVV vendor's visit page, but that page does not open the edit view from the URL. Staff had to search by hand.",
    constraints:
      "The extension had to survive the vendor login redirect, stay permission-gated, and be distributable without a public listing.",
    action:
      "The extension reads the visit key and date, runs the same search the page uses, opens the edit view, and restores the deep link after login. Optional login fill keeps credentials only in local extension storage. Access is permission-gated per user. Distribution options are an unlisted listing, a zip, or enterprise policy install. It ships with unit, harness, and fleet tests.",
    stack: "Manifest V3, enterprise policy, local mock page",
    outcome:
      "A dashboard link can open the visit edit view instead of leaving staff on a search page.",
    sre: "Internal tools still need tests, a permission gate, and a controlled install path.",
  },
  {
    id: "agents",
    kicker: "AI pipelines",
    title: "Agent-driven engineering and document extraction",
    credit: "I directed the agent playbooks and the document-extraction service.",
    problem:
      "Intake documents and engineering changes both needed a repeatable path that does not write to production by accident.",
    constraints:
      "Prompt logs must not store document contents. Production writes need an explicit approval. A failed model call must not return a blank success.",
    action:
      "The document API extracts structured fields from intake PDFs and runs on virtual-network Container Apps behind the gateway, with post-deploy and negative security tests. Report narratives use typed schemas and evidence ids, and a failure raises instead of returning empty text. Prompt logs keep metadata only. Agent playbooks split work into one change-sized task, require a database-target check, and forbid production writes without approval.",
    stack: "FastAPI document API, Container Apps, typed LLM outputs, agent playbooks",
    outcome:
      "Extraction and engineering automation have an explicit failure path and a production-write gate.",
    sre: "Automation is operable only when a failed run is visible and a production write cannot happen by default.",
  },
];

export const accelingTimeline = [
  { when: "2024", what: "Started on the on-prem automation workstation: scheduled jobs, scrapers, and PostgreSQL loads." },
  { when: "2025", what: "Moved onto the operations dashboard and API, and shipped the first document-extraction pipeline." },
  { when: "2026", what: "Directed platform delivery: containers, staging and production, migrations, cache, observability, scale profiles, and the frontend host migration." },
];
