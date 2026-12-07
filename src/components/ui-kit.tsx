import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ArchitectureStage, ProjectKind } from "@/content/projects";
import { kindLabel } from "@/content/projects";

/** Fades content up once as it enters the viewport. Honours reduced motion via MotionConfig. */
export const Reveal = ({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.5, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

export const SectionHeader = ({
  eyebrow,
  title,
  lead,
  id,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  id?: string;
}) => (
  <Reveal className="mb-12 md:mb-14">
    <p className="eyebrow">{eyebrow}</p>
    <h2 id={id} className="section-title">
      {title}
    </h2>
    {lead && <p className="section-lead">{lead}</p>}
  </Reveal>
);

const kindStyles: Record<ProjectKind, string> = {
  product: "border-primary/40 text-primary bg-primary/10",
  prototype: "border-amber-500/40 text-amber-800 dark:text-amber-300 bg-amber-400/10",
  planned: "border-border text-muted-foreground bg-secondary/60",
};

export const KindBadge = ({ kind, className }: { kind: ProjectKind; className?: string }) => (
  <span
    className={cn(
      "inline-flex items-center rounded border px-2 py-0.5 text-xs font-medium",
      kindStyles[kind],
      className,
    )}
  >
    {kindLabel[kind]}
  </span>
);

/**
 * Left-to-right architecture flow (top-to-bottom on small screens).
 * Each stage is a column of components; arrows show the direction of calls.
 */
export const FlowDiagram = ({ stages, caption }: { stages: ArchitectureStage[]; caption?: string }) => (
  <figure className="panel bg-surface-2 p-4 sm:p-6">
    {/* Desktop: stages and arrows on one row */}
    <div
      className="hidden md:grid items-start"
      style={{ gridTemplateColumns: stages.map(() => "minmax(0, 1fr)").join(" auto ") }}
    >
      {stages.map((stage, i) => (
        <div key={stage.title} className="contents">
          <div className="flex min-w-0 flex-col">
            <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{stage.title}</p>
            <ul className="space-y-2">
              {stage.items.map((item) => (
                <li key={item} className="rounded border border-border bg-card px-3 py-2 text-sm text-foreground">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          {i < stages.length - 1 && (
            <div className="flex items-center justify-center px-2 pt-9 text-primary/70" aria-hidden="true">
              <ArrowRight size={18} />
            </div>
          )}
        </div>
      ))}
    </div>

    {/* Mobile: stacked */}
    <ol className="md:hidden space-y-2">
      {stages.map((stage, i) => (
        <li key={stage.title}>
          <p className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{stage.title}</p>
          <div className="flex flex-wrap gap-2">
            {stage.items.map((item) => (
              <span key={item} className="rounded border border-border bg-card px-3 py-1.5 text-sm text-foreground">
                {item}
              </span>
            ))}
          </div>
          {i < stages.length - 1 && (
            <div className="flex justify-center py-1 text-primary/70" aria-hidden="true">
              <ArrowDown size={16} />
            </div>
          )}
        </li>
      ))}
    </ol>
    {caption && <figcaption className="mt-4 text-xs text-muted-foreground">{caption}</figcaption>}
  </figure>
);
