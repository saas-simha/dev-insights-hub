/**
 * Project case studies. Every statement here is derived from the project's own
 * documentation, source code, git history or the owner's resume (see
 * docs/PORTFOLIO_CONTENT_AUDIT.md). Repository links are intentionally absent:
 * the owner decided not to publish any.
 */

export type ProjectKind = "product" | "prototype" | "planned";

export const kindLabel: Record<ProjectKind, string> = {
  product: "Product",
  prototype: "Prototype",
  planned: "Planned",
};

export interface ArchitectureStage {
  title: string;
  items: string[];
}

export interface Project {
  slug: string;
  name: string;
  aka?: string;
  kind: ProjectKind;
  tagline: string;
  /** Evidence-based development status, shown verbatim. */
  status: string;
  problem: string;
  overview: string;
  architecture: ArchitectureStage[];
  implementation: string[];
  features: string[];
  stack: string[];
}

export const projects: Project[] = [
  {
    slug: "noteai",
    name: "NoteAI",
    aka: "Dev-Haven",
    kind: "product",
    tagline: "AI-assisted project and knowledge platform for organisations.",
    status:
      "Standalone desktop application built; multi-tenant SaaS architecture in active development.",
    problem:
      "Teams keep projects, tasks and knowledge in scattered tools, and most AI assistants cannot act safely inside an organisation's own data and permissions.",
    overview:
      "NoteAI is a project-management and knowledge platform with organisation-level user management and role-based access control. It runs as a standalone PC application and is being architected as a multi-tenant SaaS with subscription entitlements and a voice-activated AI assistant for hands-free navigation and user-authorised actions.",
    architecture: [
      { title: "Clients", items: ["React single-page app", "Electron desktop shell"] },
      { title: "API", items: ["Express 4 API", "Auth & rate limiting", "Organisation scoping", "Agent routes"] },
      { title: "Services", items: ["Storage service", "Maag email service"] },
      { title: "Data", items: ["MySQL", "JSON-file fallback"] },
    ],
    implementation: [
      "One repository serves both the React SPA and the Express API; the server also hosts the built front end.",
      "Every request carries a correlation ID through an ordered middleware pipeline: logging, rate limiting, authentication, then organisation scoping.",
      "A frozen response contract — status, success, data, error, message, correlationId — is enforced through shared helpers.",
      "Storage falls back to JSON files when MySQL is unavailable, which also allows testing without touching a real database.",
      "Outbound email is delegated to Maag over HTTP rather than sent from the application itself.",
    ],
    features: [
      "Organisation-level user management",
      "Role-based access control",
      "Projects, tasks and knowledge resources",
      "AI agent integration",
      "Desktop application with tray, updates and window state",
    ],
    stack: ["React 18", "TypeScript", "Vite", "Zustand", "Tailwind CSS", "Express 4", "MySQL", "Electron"],
  },
  {
    slug: "nopo",
    name: "NOPO",
    aka: "Noble Operations Platform",
    kind: "product",
    tagline: "A company operating platform for projects, tasks, approvals and records.",
    status:
      "In active development. Cloud deployment has been prepared but not deployed; runs locally.",
    problem:
      "Running a small technology company means tracking projects, tasks, approvals and evidence consistently, with clear roles — without a patchwork of tools.",
    overview:
      "NOPO models how a company works: projects with plans, tasks with evidence and review by a named approver, subtasks and dependencies, and roles from owner to viewer with department scope enforced in the backend. It includes reporting and a 3D virtual office view, and can use a local LLM through Ollama.",
    architecture: [
      { title: "Client", items: ["React web app", "3D virtual office"] },
      { title: "API", items: ["FastAPI routers", "Request / response schemas"] },
      { title: "Services", items: ["State-changing logic", "Audit & events", "Auth & sessions"] },
      { title: "Data & AI", items: ["SQLite (WAL)", "PostgreSQL-ready", "Ollama (local LLM)"] },
    ],
    implementation: [
      "Routers never change state directly; all state changes go through a service layer that records audit events.",
      "SQLAlchemy 2 with Alembic migrations; the database is backed up before any startup migration.",
      "Password hashing with Argon2, login lockout after repeated failures, idle and absolute session limits.",
      "The API binds to localhost by default and refuses remote binding unless explicitly allowed.",
      "Logging redacts secrets; configuration comes from environment variables only.",
    ],
    features: [
      "Project workspace computed from records",
      "Tasks with evidence, approvals, subtasks and dependencies",
      "Owner, admin, manager, member and viewer roles with department scope",
      "Reports and analytics",
      "Document generation (Word, PowerPoint, Excel, PDF)",
    ],
    stack: ["Python", "FastAPI", "SQLAlchemy 2", "Alembic", "SQLite", "Argon2", "React", "Vite", "Ollama"],
  },
  {
    slug: "maag",
    name: "Maag",
    kind: "product",
    tagline: "Local-first email automation service with durable delivery.",
    status: "Built as a standalone, reusable service. NoteAI is its first integrated client.",
    problem:
      "Applications that send email should not block on the mail client, lose messages when something crashes, or each re-implement retries and bounce handling.",
    overview:
      "Maag accepts email requests from trusted applications over HTTP, persists each one as a durable job and returns a job ID immediately. A background worker sends through the locally installed Microsoft Outlook application, and a delivery monitor watches for bounces and delivery reports and feeds the outcome back onto the job.",
    architecture: [
      { title: "Clients", items: ["NoteAI", "Other trusted apps"] },
      { title: "API", items: ["FastAPI", "API key + client credentials", "202 Accepted + job ID"] },
      { title: "Queue", items: ["SQLite (WAL) job store", "Atomic claim with lease"] },
      { title: "Delivery", items: ["Background worker", "Outlook (COM / MAPI)", "Delivery monitor"] },
    ],
    implementation: [
      "Asynchronous contract: callers submit and receive a job ID; they never wait for Outlook.",
      "Jobs are claimed atomically with a lease so a crashed worker's job can be recovered.",
      "Retry policy, backoff and attempt budgets live in Maag, not in the calling applications.",
      "The worker runs in its own COM apartment; bounce parsing correlates reports back to jobs.",
      "Operational dashboard, Docker Compose setup and Windows install / start / stop scripts.",
    ],
    features: [
      "Durable job queue with crash recovery",
      "Retries with backoff",
      "Bounce and delivery-report tracking",
      "Operational dashboard",
      "Client authentication per application",
    ],
    stack: ["Python", "FastAPI", "SQLite", "Alembic", "pywin32 (Outlook COM)", "Docker"],
  },
  {
    slug: "docchat",
    name: "DocChat",
    kind: "product",
    tagline: "Private document question answering with file and page citations.",
    status: "Built as a local Python application. No cloud AI services are used.",
    problem:
      "People need answers from their own documents, but sending confidential files to cloud AI services is often not acceptable — and answers without sources cannot be trusted.",
    overview:
      "DocChat indexes local documents and answers questions with document-grounded responses that cite the file and page they came from. Language-model inference runs locally through Ollama.",
    architecture: [
      { title: "Ingest", items: ["Text extraction", "Chunking"] },
      { title: "Index", items: ["Indexer", "SQLite store"] },
      { title: "Answer", items: ["Retrieval", "Local LLM via Ollama", "Citations"] },
      { title: "Quality", items: ["Evaluation", "Feedback", "Diagnostics"] },
    ],
    implementation: [
      "Separate modules for extraction, chunking, indexing, retrieval and answering keep each step testable.",
      "Answers are grounded in retrieved passages and returned with file and page citations.",
      "Evaluation and feedback modules support measuring answer quality over time.",
      "Runs entirely on the local machine, with an API layer and a user interface.",
    ],
    features: [
      "Local document indexing",
      "Grounded answers with file and page citations",
      "No dependency on cloud AI services",
      "Evaluation and feedback tooling",
    ],
    stack: ["Python", "Ollama", "SQLite"],
  },
  {
    slug: "medivault",
    name: "MediVault",
    kind: "product",
    tagline: "Hospital operations platform with role-based access and a REST API.",
    status: "Substantial development; latest updates in April 2026.",
    problem:
      "Hospital teams — administrators, nurses, duty medical officers, doctors and heads of department — need one place for operations, tasks and emergency protocols, with access matched to their role.",
    overview:
      "MediVault is a hospital operating system covering real-time operations, role-based access, task management and emergency protocols, with a developer-first REST API.",
    architecture: [
      { title: "Client", items: ["React / Vite UI", "Server-rendered templates"] },
      { title: "API", items: ["Flask REST API", "API-key protection", "Role-based access"] },
      { title: "Data", items: ["MySQL", "SQLite fallback"] },
      { title: "Delivery", items: ["GitHub Actions", "cPanel (Passenger WSGI)"] },
    ],
    implementation: [
      "Flask with SQLAlchemy; automatically falls back to SQLite when MySQL is not configured.",
      "Roles for administrator, nurse, duty medical officer, doctor, senior doctor and head of department.",
      "A documented REST API with a Postman collection.",
      "Automated build-and-deploy pipeline from GitHub Actions to a Passenger WSGI host.",
    ],
    features: ["Hospital operations views", "Role-based access", "Task management", "Emergency protocols", "REST API"],
    stack: ["Python", "Flask", "SQLAlchemy", "MySQL", "React", "Vite", "GitHub Actions"],
  },
  {
    slug: "query-ai",
    name: "Query AI",
    kind: "product",
    tagline: "Natural language to SQL, validated against the live schema.",
    status: "Backend API built; latest updates in July 2026.",
    problem:
      "Business users can describe the data they need but cannot write SQL — and tools that execute generated SQL or invent results are risky.",
    overview:
      "Query AI has one responsibility: turn a natural-language question into the most accurate SQL query for a connected database. It discovers the schema dynamically, validates the SQL before returning it, and never executes queries or returns fabricated results.",
    architecture: [
      { title: "Understand", items: ["Intent detection", "Structured intent"] },
      { title: "Discover", items: ["Schema discovery", "Relationship analysis", "Metadata resolution"] },
      { title: "Generate", items: ["SQL generation"] },
      { title: "Verify", items: ["Validation against live schema", "Return SQL only"] },
    ],
    implementation: [
      "Clean architecture: API routers, services, repositories, models and schemas in separate layers.",
      "Nothing about the target schema is hard-coded: tables, keys, views, indexes and relationships are discovered.",
      "Fuzzy entity and column resolution in an internal metadata layer.",
      "Per-request timing logs; SQLite by default and designed for PostgreSQL.",
      "Unit and API tests with pytest.",
    ],
    features: [
      "Database connection registry",
      "Dynamic schema discovery",
      "Natural language → intent → SQL",
      "SQL validation before return",
      "Never executes queries",
    ],
    stack: ["Python", "FastAPI", "SQLAlchemy", "Pydantic", "Alembic", "pytest"],
  },
  {
    slug: "guardianeye",
    name: "GuardianEye",
    kind: "prototype",
    tagline: "Desktop camera monitor with owner face recognition.",
    status: "Local prototype.",
    problem: "Know when someone other than the owner is in front of a computer, and keep a record of it.",
    overview:
      "GuardianEye registers the owner's face, recognises people in the camera feed and records video and snapshots when the situation calls for it, with a desktop interface for reviewing recordings.",
    architecture: [
      { title: "Capture", items: ["Camera", "OpenCV"] },
      { title: "Recognise", items: ["InsightFace", "ONNX Runtime", "Owner embedding match"] },
      { title: "Act", items: ["Recorder", "Snapshots", "Logs"] },
      { title: "Review", items: ["PySide6 desktop UI", "Recording list & player"] },
    ],
    implementation: [
      "Owner registration stores a face embedding; recognition compares against a configurable threshold.",
      "Recording continues for a configurable period after a person leaves the frame.",
      "Desktop interface with camera view, status bar, recording list and video player.",
      "Packaging set up with PyInstaller for distribution as a desktop application.",
    ],
    features: ["Owner face registration", "Live recognition", "Automatic recording and snapshots", "Recording review"],
    stack: ["Python", "OpenCV", "InsightFace", "ONNX Runtime", "PySide6", "PyInstaller"],
  },
  {
    slug: "entrix",
    name: "Entrix",
    kind: "prototype",
    tagline: "Identity and access management with single sign-on across my applications.",
    status: "Prototype, developed in two variants.",
    problem:
      "A family of applications needs one place to manage users, organisations and access, instead of separate logins in every app.",
    overview:
      "Entrix is a local IAM platform with administrator, organisation and employee dashboards, password reset flows and an application API, used to provide sign-on for my own applications.",
    architecture: [
      { title: "Client", items: ["Server-rendered UI", "Admin / organisation / employee dashboards"] },
      { title: "Service", items: ["Flask", "Session store", "Application API"] },
      { title: "Data", items: ["JSON storage per environment"] },
      { title: "Variant", items: ["FastAPI", "JWT", "bcrypt", "MySQL"] },
    ],
    implementation: [
      "Separate local, development and production environments, each with its own data and port.",
      "Forgot-password and reset flows built around request IDs.",
      "A second variant explores token-based authentication with FastAPI, JWT and bcrypt on MySQL.",
    ],
    features: ["Role-based dashboards", "Password reset", "Per-environment data", "Application sign-on API"],
    stack: ["Python", "Flask", "FastAPI", "JWT", "bcrypt", "MySQL", "HTML / CSS / JavaScript"],
  },
  {
    slug: "devdeploy",
    name: "DevDeploy",
    kind: "prototype",
    tagline: "Deployment control centre — interface prototype.",
    status: "User-interface prototype. Deployments are simulated; there is no live pipeline backend.",
    problem:
      "Small teams deploy many projects and need a single place to see pipelines, pull requests and deployment logs.",
    overview:
      "DevDeploy explores the user experience of a deployment control centre: projects, a pipeline builder, deployment logs and pull requests, driven by simulated data.",
    architecture: [
      { title: "Views", items: ["Dashboard", "Projects", "Pipeline builder", "Deployment logs", "Pull requests"] },
      { title: "State", items: ["Simulated deploy engine", "Sample data"] },
    ],
    implementation: [
      "React application with routing for each area of the control centre.",
      "A simulated deployment engine drives the logs and status views for demonstration.",
    ],
    features: ["Project overview", "Visual pipeline builder", "Deployment log viewer", "Pull request view"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
  },
  {
    slug: "smarttaskpro",
    name: "SmartTaskPro",
    kind: "planned",
    tagline: "Role-based task management for small organisations.",
    status: "Planned. Requirements and architecture are documented; implementation has not started.",
    problem: "Small organisations need simple, mobile-friendly task management with roles, reminders and an audit trail.",
    overview:
      "SmartTaskPro is specified as a responsive, role-based task application on a pure Python WSGI stack, designed for shared hosting.",
    architecture: [
      { title: "Client", items: ["Responsive HTML / CSS / JS"] },
      { title: "Application", items: ["Python WSGI entry", "Route dispatcher", "Controllers"] },
      { title: "Services", items: ["Auth & OTP", "Reminders", "Audit trail", "Mail retry queue"] },
      { title: "Data", items: ["MySQL", "File storage", "SMTP"] },
    ],
    implementation: [
      "Specified modules: authentication with OTP, task CRUD, reminders, file upload, audit logs and admin tools.",
      "Every action is to be logged with an event ID, user and timestamp.",
    ],
    features: ["Admin, employee and customer dashboards (planned)", "OTP sign-in (planned)", "Reminders (planned)"],
    stack: ["Python (WSGI)", "MySQL", "HTML / CSS / JavaScript"],
  },
  {
    slug: "ml-pipeline-monitor",
    name: "ML Pipeline Monitor",
    kind: "planned",
    tagline: "One view of the health of my products and their dependencies.",
    status: "Planned. The scope is defined; implementation has not started.",
    problem:
      "As products like NoteAI and Maag depend on databases, Outlook and network connectivity, failures need to be visible in one place before users notice them.",
    overview:
      "A monitoring platform designed to track application health, pipeline runs, database, Outlook and internet connectivity, and email delivery failures across NoteAI, Maag and other services.",
    architecture: [
      { title: "Sources", items: ["NoteAI", "Maag", "Other services"] },
      { title: "Checks", items: ["App health", "Pipeline runs", "Database", "Outlook & network", "Email delivery"] },
      { title: "Output", items: ["Monitoring dashboard"] },
    ],
    implementation: ["Design stage: the checks and the services to monitor have been defined."],
    features: ["Health checks (planned)", "Pipeline run tracking (planned)", "Delivery failure alerts (planned)"],
    stack: ["To be decided"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
