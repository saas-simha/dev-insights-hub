import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { KindBadge, Reveal, SectionHeader } from "@/components/ui-kit";
import { projects, type ProjectKind } from "@/content/projects";

type Filter = "all" | ProjectKind;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "product", label: "Products" },
  { id: "prototype", label: "Prototypes" },
  { id: "planned", label: "Planned" },
];

const kindNote: Record<ProjectKind, string> = {
  product: "Substantial products with working implementations.",
  prototype: "Experiments that explore an idea or interface.",
  planned: "Designed and documented, not yet built.",
};

const ProjectsSection = () => {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = projects.filter((p) => filter === "all" || p.kind === filter);

  return (
    <section id="projects" aria-labelledby="projects-title" className="section border-t border-border bg-surface-2/40">
      <div className="container-page">
        <SectionHeader
          id="projects-title"
          eyebrow="Projects & products"
          title="What I build"
          lead="Independent products, prototypes and planned work — each labelled honestly by its stage. Open any entry for the full case study."
        />

        <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
          {filters.map((f) => {
            const count = f.id === "all" ? projects.length : projects.filter((p) => p.kind === f.id).length;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "rounded-md border px-3 py-1.5 text-sm transition-colors",
                  filter === f.id
                    ? "border-primary/50 bg-primary/10 text-heading"
                    : "border-border text-muted-foreground hover:text-heading",
                )}
              >
                {f.label} <span className="ml-1 text-xs text-muted-foreground">{count}</span>
              </button>
            );
          })}
        </div>
        {filter !== "all" && <p className="-mt-4 mb-6 text-sm text-muted-foreground">{kindNote[filter]}</p>}

        <ul className="divide-y divide-border border-y border-border" aria-live="polite">
          {shown.map((p) => (
            <li key={p.slug}>
              <Reveal>
                <Link
                  to={`/projects/${p.slug}`}
                  className="group grid gap-3 py-6 md:grid-cols-[12rem_1fr_auto] md:items-start md:gap-8"
                >
                  <div>
                    <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">{p.name}</h3>
                    {p.aka && <p className="text-xs text-muted-foreground">{p.aka}</p>}
                    <KindBadge kind={p.kind} className="mt-2" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-heading">{p.tagline}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.problem}</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technology stack">
                      {p.stack.slice(0, 6).map((s) => (
                        <li key={s} className="tag">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <span className="hidden md:inline-flex items-center gap-1 pt-1 text-sm text-muted-foreground group-hover:text-primary">
                    Case study <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ProjectsSection;
