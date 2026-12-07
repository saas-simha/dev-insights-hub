/**
 * Single source of truth for the portfolio's professional content.
 *
 * Sources: the owner's resume (Nov 2026), certificate files and owner
 * decisions recorded in docs/PORTFOLIO_CONTENT_AUDIT.md. Do not add facts
 * here that are not backed by one of those sources.
 */

export const profile = {
  name: "Gali Narasimha Rao",
  shortName: "Narasimha",
  location: "Guntur, Andhra Pradesh, India",
  roles: ["MuleSoft Developer"],
  headline: "Engineering enterprise systems. Building intelligent solutions.",
  summary:
    "MuleSoft Certified Developer with 5+ years of experience designing, building and supporting enterprise APIs and integrations on MuleSoft Anypoint Platform, from API-led development to L3 production support. I also build AI and automation products and train developers in full-stack engineering, REST APIs and MuleSoft.",
  yearsExperience: "5+",
  email: "narasimharao.gali1439@gmail.com",
  phone: "+91 7981161781",
  phoneHref: "tel:+917981161781",
  linkedin: "https://linkedin.com/in/galinarasimharao",
  linkedinLabel: "linkedin.com/in/galinarasimharao",
  company: { name: "GSR Technologies", url: "https://gsrtechno.in" },
  portfolioUrl: "https://narasimha.gsrtechno.in",
};

export const about = {
  background: [
    "I am an integration engineer at heart. Since 2021 I have worked on MuleSoft Anypoint Platform — first at Apisero, designing System, Process and Experience APIs and delivering end-to-end integrations with Salesforce and third-party platforms, and since 2023 at NTT DATA, where I build integrations and now own L3 production support for business-critical integration applications in the pharmaceutical, clinical and medical sectors.",
    "Outside that work I build software products of my own: AI and automation applications that run locally, multi-tenant platforms and the services around them. They are where I practise architecture end to end — from data model and API contract to desktop packaging and deployment.",
  ],
  interests: [
    "Enterprise integration and API-led architecture",
    "AI applications with local LLMs and retrieval",
    "Multi-tenant SaaS design and access control",
    "Reliable background processing and automation",
  ],
  principles: [
    {
      title: "Design for the incident",
      body: "L3 support taught me to build systems that explain themselves: correlation IDs on every request, structured logs, audit trails and clear error contracts.",
    },
    {
      title: "Layers with contracts",
      body: "API-led connectivity, frozen response contracts and routers that never change state directly keep systems changeable without surprises.",
    },
    {
      title: "Local-first, privacy-aware AI",
      body: "Where it fits, AI runs on the user's machine — local models and document-grounded answers with citations, without sending data to cloud AI services.",
    },
    {
      title: "Durable by default",
      body: "Work that must not be lost goes through persistent queues with leases, retries and recovery instead of fire-and-forget calls.",
    },
  ],
  mentoring:
    "I enjoy helping developers become productive engineers: hands-on assignments, real project work and the habits that matter in production — version control, clean APIs and reading logs.",
  education: {
    degree: "Bachelor of Engineering – Computer Science",
    institution: "Sri Chandrasekharendra Saraswathi Vishwa Mahavidyalaya",
    period: "2017 – 2021",
  },
};

export interface Role {
  title: string;
  company: string;
  period: string;
  points: string[];
}

export const experience: Role[] = [
  {
    title: "Digital Technology Analyst",
    company: "NTT DATA",
    period: "Oct 2024 – Present",
    points: [
      "Own L3 production support for business-critical MuleSoft integration applications, resolving escalated incidents for pharmaceutical, clinical and medical organisations.",
      "Diagnose and resolve complex API failures in DataWeave transformations and external system connectivity, restoring service within SLA.",
      "Lead root cause analysis for production incidents and deliver permanent fixes that prevent recurrence.",
      "Execute CI/CD releases and deployments using Jenkins and Azure DevOps.",
    ],
  },
  {
    title: "Digital Technology Junior Analyst",
    company: "NTT DATA",
    period: "Oct 2023 – Sep 2024",
    points: [
      "Developed and maintained MuleSoft integrations connecting Salesforce, databases and SFTP file transfers with enterprise systems.",
      "Built and enhanced REST APIs and DataWeave transformations following API-led connectivity architecture.",
      "Implemented CI/CD pipelines and automated deployments, reducing manual release effort.",
    ],
  },
  {
    title: "Associate Software Analyst",
    company: "Apisero",
    period: "May 2021 – Sep 2023",
    points: [
      "Designed and implemented System, Process and Experience APIs for enterprise integrations.",
      "Delivered end-to-end integrations between enterprise applications, Salesforce and third-party platforms.",
      "Built reusable integration components and optimised DataWeave transformations to improve API performance and reduce development effort.",
    ],
  },
];

export interface Certification {
  name: string;
  issuer: string;
  /** Only set when verified from the certificate file. */
  issued?: string;
  note?: string;
}

export const certifications: Certification[] = [
  { name: "MuleSoft Certified Developer – Level 1", issuer: "MuleSoft", issued: "October 2021" },
  // Confirmed by the owner. Date and credential ID could not be verified, so they are omitted.
  { name: "MuleSoft Certified Developer – Level 2", issuer: "MuleSoft" },
];

export type SkillLevel = "professional" | "projects" | "exploring";

export interface SkillGroup {
  title: string;
  description: string;
  skills: { name: string; level: SkillLevel }[];
}

export const skillLegend: Record<SkillLevel, string> = {
  professional: "Used professionally",
  projects: "Used in my products and training",
  exploring: "Currently exploring",
};

export const expertise: SkillGroup[] = [
  {
    title: "MuleSoft & Enterprise Integration",
    description: "API-led integrations on Anypoint Platform, from design to L3 support.",
    skills: [
      { name: "MuleSoft Anypoint Platform", level: "professional" },
      { name: "DataWeave", level: "professional" },
      { name: "RAML", level: "professional" },
      { name: "API-led connectivity", level: "professional" },
      { name: "REST APIs", level: "professional" },
      { name: "Salesforce integration", level: "professional" },
      { name: "SFTP integration", level: "professional" },
      { name: "L3 support & RCA", level: "professional" },
    ],
  },
  {
    title: "Java & Backend Engineering",
    description: "Service and API development across Java, Python and Node.js.",
    skills: [
      { name: "Java", level: "projects" },
      { name: "Spring Boot", level: "projects" },
      { name: "Python · FastAPI", level: "projects" },
      { name: "Flask · WSGI", level: "projects" },
      { name: "Node.js · Express", level: "projects" },
    ],
  },
  {
    title: "Full Stack Development",
    description: "Web and desktop front ends for the products I build.",
    skills: [
      { name: "React", level: "projects" },
      { name: "TypeScript", level: "projects" },
      { name: "Vite · Tailwind CSS", level: "projects" },
      { name: "HTML5 · CSS3 · JavaScript", level: "projects" },
      { name: "Electron desktop apps", level: "projects" },
      { name: "PySide6 desktop UI", level: "projects" },
    ],
  },
  {
    title: "AI, LLM & RAG",
    description: "Local-first AI applications and agents.",
    skills: [
      { name: "LLM integration", level: "projects" },
      { name: "Ollama (local models)", level: "projects" },
      { name: "Retrieval-augmented generation", level: "projects" },
      { name: "AI agents", level: "projects" },
      { name: "Natural language to SQL", level: "projects" },
      { name: "InsightFace · ONNX Runtime", level: "projects" },
      { name: "ML pipeline monitoring", level: "exploring" },
    ],
  },
  {
    title: "DevOps & Cloud",
    description: "Release automation at work and deployment pipelines for my products.",
    skills: [
      { name: "Jenkins", level: "professional" },
      { name: "Azure DevOps", level: "professional" },
      { name: "CI/CD pipelines", level: "professional" },
      { name: "Git", level: "professional" },
      { name: "GitHub Actions", level: "projects" },
      { name: "Docker · Docker Compose", level: "projects" },
      { name: "cPanel (Passenger) hosting", level: "projects" },
      { name: "Cloudflare Workers", level: "projects" },
    ],
  },
  {
    title: "Databases & System Architecture",
    description: "Data models, migrations and the architecture around them.",
    skills: [
      { name: "MySQL", level: "projects" },
      { name: "SQLite (WAL)", level: "projects" },
      { name: "SQLAlchemy · Alembic", level: "projects" },
      { name: "PostgreSQL", level: "exploring" },
      { name: "Multi-tenant RBAC design", level: "projects" },
      { name: "Durable job queues", level: "projects" },
      { name: "Clean architecture", level: "projects" },
    ],
  },
];

export const training = {
  intro:
    "Alongside engineering work I deliver technical training and workshops, and mentor students and junior developers through hands-on assignments and real-world, project-based applications.",
  topics: [
    { area: "Programming", items: ["Java"] },
    { area: "Full stack development", items: ["HTML", "CSS", "JavaScript", "React.js", "Node.js"] },
    { area: "Data", items: ["MySQL"] },
    { area: "Engineering practice", items: ["Git", "REST APIs", "DevOps"] },
    { area: "Enterprise integration", items: ["MuleSoft"] },
  ],
  approach: [
    { title: "Hands-on first", body: "Concepts are introduced through working code and assignments, not slides alone." },
    { title: "Real projects", body: "Learners build project-based applications that mirror real-world requirements." },
    { title: "Production habits", body: "Version control, clean APIs and reading logs are part of the course, not an afterthought." },
  ],
};

export const gsr = {
  intro:
    "GSR Technologies is my technology venture. It is where I bring together product engineering, AI and automation, integration expertise and training.",
  tagline: "Engineering Tomorrow, Today.",
  areas: [
    { title: "Software Engineering", body: "Web, desktop and backend products designed and built end to end." },
    { title: "AI & Intelligent Automation", body: "Local-first AI assistants, document intelligence and workflow automation." },
    { title: "Enterprise Integration", body: "API-led integration design grounded in years of MuleSoft delivery and support." },
    { title: "Cloud & DevOps", body: "Build and release pipelines, containerisation and hosting for modern applications." },
    { title: "GSR Academy", body: "Technical training in full-stack development, REST APIs, DevOps and MuleSoft." },
  ],
};

/** Engineering journal entries. The section stays hidden while this is empty. */
export const journal: { title: string; date: string; summary: string; href: string }[] = [];
