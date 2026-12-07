import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FlowDiagram, KindBadge } from "@/components/ui-kit";
import { getProject, projects } from "@/content/projects";
import { profile } from "@/content/profile";
import NotFound from "./NotFound";

const Block = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="border-t border-border py-10">
    <h2 className="mb-4 text-xl font-semibold">{title}</h2>
    {children}
  </section>
);

const ProjectPage = () => {
  const { slug = "" } = useParams();
  const project = getProject(slug);

  useEffect(() => {
    document.title = project ? `${project.name} — ${profile.name}` : `Not found — ${profile.name}`;
  }, [project]);

  if (!project) return <NotFound />;

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <div className="min-h-screen">
      <Navbar />
      <main id="main" className="container-page pt-28 pb-20">
        <Link to="/#projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-heading">
          <ArrowLeft size={16} aria-hidden="true" /> All projects
        </Link>

        <header className="mt-8 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <KindBadge kind={project.kind} />
            {project.aka && <span className="text-sm text-muted-foreground">also known as {project.aka}</span>}
          </div>
          <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">{project.name}</h1>
          <p className="mt-3 text-lg text-muted-foreground">{project.tagline}</p>
        </header>

        <dl className="mt-10 grid gap-6 rounded-lg border border-border bg-card p-6 md:grid-cols-3">
          <div className="md:col-span-2">
            <dt className="text-xs uppercase tracking-wide text-muted-foreground">Development status</dt>
            <dd className="mt-1 text-sm text-heading">{project.status}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-muted-foreground">Source code</dt>
            <dd className="mt-1 flex items-center gap-2 text-sm text-heading">
              <Lock size={14} aria-hidden="true" /> Private — not published
            </dd>
          </div>
          <div className="md:col-span-3">
            <dt className="text-xs uppercase tracking-wide text-muted-foreground">Technology stack</dt>
            <dd className="mt-2 flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <span key={s} className="tag">
                  {s}
                </span>
              ))}
            </dd>
          </div>
        </dl>

        <div className="mt-6 grid gap-x-12 lg:grid-cols-2">
          <Block title="Problem">
            <p className="leading-relaxed text-muted-foreground">{project.problem}</p>
          </Block>
          <Block title="Overview">
            <p className="leading-relaxed text-muted-foreground">{project.overview}</p>
          </Block>
        </div>

        <Block title={project.kind === "planned" ? "Planned architecture" : "Architecture"}>
          <FlowDiagram
            stages={project.architecture}
            caption={
              project.kind === "planned"
                ? "Planned design — not yet implemented."
                : "Simplified component view, derived from the project's code and documentation."
            }
          />
        </Block>

        <div className="grid gap-x-12 lg:grid-cols-[1.4fr_1fr]">
          <Block title={project.kind === "planned" ? "Design notes" : "Technical implementation"}>
            <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground">
              {project.implementation.map((i) => (
                <li key={i} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  {i}
                </li>
              ))}
            </ul>
          </Block>
          <Block title="Features">
            <ul className="space-y-2 text-sm text-muted-foreground">
              {project.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                  {f}
                </li>
              ))}
            </ul>
          </Block>
        </div>

        <nav aria-label="More projects" className="mt-6 flex flex-col gap-3 border-t border-border pt-8 sm:flex-row sm:justify-between">
          <Link to="/#projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-heading">
            <ArrowLeft size={16} aria-hidden="true" /> All projects
          </Link>
          <Link to={`/projects/${next.slug}`} className="inline-flex items-center gap-2 text-sm text-primary hover:underline underline-offset-4">
            Next: {next.name} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </nav>
      </main>
      <Footer />
    </div>
  );
};

export default ProjectPage;
