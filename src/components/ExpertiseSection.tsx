import { cn } from "@/lib/utils";
import { Reveal, SectionHeader } from "@/components/ui-kit";
import SkillsGlobe from "@/components/visual/SkillsGlobe";
import { expertise, skillLegend, type SkillLevel } from "@/content/profile";

const levelStyle: Record<SkillLevel, string> = {
  professional: "border-primary/40 bg-primary/10 text-heading",
  projects: "border-border bg-secondary/60 text-foreground",
  exploring: "border-dashed border-muted-foreground/60 bg-transparent text-muted-foreground",
};

const LevelKey = ({ level }: { level: SkillLevel }) => (
  <span className="inline-flex items-center gap-2 text-xs text-muted-foreground">
    <span aria-hidden="true" className={cn("h-3 w-5 rounded-sm border", levelStyle[level])} />
    {skillLegend[level]}
  </span>
);

const ExpertiseSection = () => (
  <section id="expertise" aria-labelledby="expertise-title" className="section border-t border-border">
    <div className="container-page">
      <div className="mb-12 grid items-center gap-10 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <SectionHeader
            id="expertise-title"
            eyebrow="Expertise"
            title="Technical expertise"
            lead="Grouped by discipline, and marked by where each skill comes from — professional work, my own products and training, or current exploration."
          />
          <Reveal className="flex flex-col gap-2">
            {(Object.keys(skillLegend) as SkillLevel[]).map((l) => (
              <LevelKey key={l} level={l} />
            ))}
          </Reveal>
        </div>

        <Reveal>
          <figure>
            <div className="panel relative mx-auto aspect-square w-full max-w-[520px] overflow-hidden bg-surface-2">
              <SkillsGlobe className="absolute inset-0 h-full w-full" />
            </div>
            <figcaption className="mt-3 text-center text-xs text-muted-foreground">
              The stack I work with — drag to rotate. Logos from Simple Icons (CC0); trademarks belong to their owners.
            </figcaption>
          </figure>
        </Reveal>
      </div>

      <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
        {expertise.map((group, i) => (
          <Reveal key={group.title} delay={(i % 3) * 0.05} className="bg-card p-6">
            <h3 className="text-base font-semibold">{group.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{group.description}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((s) => (
                <li key={s.name} className={cn("rounded border px-2.5 py-1 text-xs", levelStyle[s.level])}>
                  {s.name}
                  <span className="sr-only"> — {skillLegend[s.level]}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default ExpertiseSection;
