import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FlowDiagram, Reveal, SectionHeader } from "@/components/ui-kit";
import NoteAiWorkspaceDemo from "@/components/labs/NoteAiWorkspaceDemo";
import type { ArchitectureStage } from "@/content/projects";

interface LabItem {
  title: string;
  source: string;
  body: string;
  stages: ArchitectureStage[];
}

const architecture: LabItem[] = [
  {
    title: "API-led connectivity",
    source: "Professional practice · MuleSoft",
    body: "Experience APIs shape data for each channel, Process APIs orchestrate business logic, and System APIs unlock individual systems of record. Each layer can change without breaking the others. Shown here as a generic pattern, without client specifics.",
    stages: [
      { title: "Channels", items: ["Web", "Mobile", "Partners"] },
      { title: "Experience APIs", items: ["Channel-specific contracts"] },
      { title: "Process APIs", items: ["Orchestration", "Business rules"] },
      { title: "System APIs", items: ["One per system of record"] },
      { title: "Systems", items: ["Salesforce", "Databases", "SFTP"] },
    ],
  },
  {
    title: "Durable job queue",
    source: "From Maag",
    body: "Callers get a job ID immediately; a persistent queue and leased claims mean no request is lost when a worker crashes, and retries live in one place.",
    stages: [
      { title: "Submit", items: ["HTTP request", "Client authentication"] },
      { title: "Persist", items: ["INSERT job", "202 + job ID"] },
      { title: "Process", items: ["Atomic claim with lease", "Retry with backoff"] },
      { title: "Observe", items: ["Delivery monitor", "Outcome on job"] },
    ],
  },
  {
    title: "Layered service backend",
    source: "From NOPO",
    body: "Routers validate and delegate; only the service layer changes state, and every change records an audit event. Migrations run after an automatic backup.",
    stages: [
      { title: "API", items: ["Routers", "Schemas"] },
      { title: "Services", items: ["State changes only here"] },
      { title: "Audit", items: ["Events", "Redacted logs"] },
      { title: "Data", items: ["SQLAlchemy", "Alembic migrations"] },
    ],
  },
];

const ai: LabItem[] = [
  {
    title: "Document-grounded answers",
    source: "From DocChat",
    body: "Answers come only from retrieved passages of the user's own documents, with file and page citations, and the model runs locally.",
    stages: [
      { title: "Ingest", items: ["Extract", "Chunk"] },
      { title: "Index", items: ["Local store"] },
      { title: "Retrieve", items: ["Relevant passages"] },
      { title: "Answer", items: ["Local LLM (Ollama)", "File + page citations"] },
    ],
  },
  {
    title: "Natural language to SQL",
    source: "From Query AI",
    body: "The question becomes a structured intent, mapped onto a schema discovered at runtime; the SQL is validated against the live schema and returned — never executed.",
    stages: [
      { title: "Understand", items: ["Intent detection"] },
      { title: "Discover", items: ["Schema", "Relationships", "Metadata"] },
      { title: "Generate", items: ["SQL"] },
      { title: "Verify", items: ["Validate", "Return SQL only"] },
    ],
  },
];

const devops: LabItem[] = [
  {
    title: "Integration release pipeline",
    source: "Professional practice · Jenkins & Azure DevOps",
    body: "The release flow I execute for MuleSoft applications, shown generically: automated build and tests, packaging, promotion through environments and post-deployment checks.",
    stages: [
      { title: "Source", items: ["Commit", "Merge"] },
      { title: "Build", items: ["Build", "Tests"] },
      { title: "Release", items: ["Package", "Deploy to environment"] },
      { title: "Verify", items: ["Smoke checks", "Monitoring"] },
    ],
  },
  {
    title: "Python web apps to shared hosting",
    source: "From MediVault",
    body: "Push-to-deploy for a Flask application: GitHub Actions builds the app and synchronises it to a Passenger WSGI host.",
    stages: [
      { title: "Source", items: ["GitHub"] },
      { title: "CI", items: ["GitHub Actions", "Build"] },
      { title: "Transfer", items: ["FTP(S) sync"] },
      { title: "Run", items: ["Passenger WSGI"] },
    ],
  },
  {
    title: "Static site on the edge",
    source: "This portfolio",
    body: "This site is configured to build with Vite and deploy to Cloudflare Workers as static assets, with client-side routing fallback and security headers.",
    stages: [
      { title: "Source", items: ["GitHub push"] },
      { title: "Build", items: ["Workers Builds", "Vite"] },
      { title: "Deploy", items: ["wrangler deploy"] },
      { title: "Serve", items: ["Static assets", "SPA fallback", "Security headers"] },
    ],
  },
  {
    title: "Containerised service",
    source: "From Maag",
    body: "A service packaged with a Dockerfile and Docker Compose alongside native Windows install, start and stop scripts.",
    stages: [
      { title: "Package", items: ["Dockerfile"] },
      { title: "Compose", items: ["Docker Compose"] },
      { title: "Operate", items: ["Start / stop scripts", "Dashboard"] },
    ],
  },
];

const LabList = ({ items }: { items: LabItem[] }) => (
  <div className="space-y-12">
    {items.map((item) => (
      <article key={item.title} className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-10">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{item.source}</p>
          <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
        </div>
        <FlowDiagram stages={item.stages} />
      </article>
    ))}
  </div>
);

const LabsSection = () => (
  <section id="labs" aria-labelledby="labs-title" className="section border-t border-border">
    <div className="container-page">
      <SectionHeader
        id="labs-title"
        eyebrow="Labs"
        title="Architecture, AI and DevOps notebooks"
        lead="Patterns I use and the reasoning behind them, drawn from my professional practice and my own products."
      />

      <Reveal>
        <Tabs defaultValue="architecture">
          <TabsList className="mb-10 h-auto flex-wrap justify-start gap-1 bg-secondary/60 p-1">
            <TabsTrigger value="architecture" className="data-[state=active]:bg-background">
              Architecture Lab
            </TabsTrigger>
            <TabsTrigger value="ai" className="data-[state=active]:bg-background">
              AI &amp; Innovation Lab
            </TabsTrigger>
            <TabsTrigger value="devops" className="data-[state=active]:bg-background">
              DevOps &amp; Cloud Lab
            </TabsTrigger>
          </TabsList>

          <TabsContent value="architecture">
            <LabList items={architecture} />
          </TabsContent>

          <TabsContent value="ai">
            <LabList items={ai} />
            <article className="mt-12 grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-10">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">From NoteAI</p>
                <h3 className="mt-2 text-lg font-semibold">Workspace demonstration</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  An interactive preview of the NoteAI workspace experience. Everything inside it is sample data for
                  demonstration — it does not show my real tasks, activity or statistics.
                </p>
              </div>
              <NoteAiWorkspaceDemo />
            </article>
          </TabsContent>

          <TabsContent value="devops">
            <LabList items={devops} />
          </TabsContent>
        </Tabs>
      </Reveal>
    </div>
  </section>
);

export default LabsSection;
