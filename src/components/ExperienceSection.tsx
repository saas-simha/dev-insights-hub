import { Reveal, SectionHeader } from "@/components/ui-kit";
import { experience, profile } from "@/content/profile";

const ExperienceSection = () => (
  <section id="experience" aria-labelledby="experience-title" className="section border-t border-border bg-surface-2/40">
    <div className="container-page">
      <SectionHeader
        id="experience-title"
        eyebrow="Experience"
        title="Professional experience"
        lead={`${profile.yearsExperience} years of MuleSoft development, enterprise integration and production support.`}
      />

      <ol className="relative space-y-10 border-l border-border pl-6 md:pl-10">
        {experience.map((role, i) => (
          <li key={`${role.company}-${role.title}`}>
            <Reveal delay={i * 0.05}>
              <span
                aria-hidden="true"
                className="absolute -left-[5px] mt-2 h-2.5 w-2.5 rounded-full border-2 border-primary bg-background"
              />
              <div className="grid gap-2 md:grid-cols-[1fr_auto] md:items-baseline">
                <h3 className="text-lg font-semibold">
                  {role.title} <span className="font-normal text-muted-foreground">· {role.company}</span>
                </h3>
                <p className="font-mono text-xs text-muted-foreground">{role.period}</p>
              </div>
              <ul className="mt-3 max-w-3xl space-y-2 text-sm leading-relaxed text-muted-foreground">
                {role.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default ExperienceSection;
