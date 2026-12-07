import { ArrowUpRight, Boxes, BrainCircuit, Cable, CloudCog, GraduationCap } from "lucide-react";
import { Reveal, SectionHeader } from "@/components/ui-kit";
import { gsr, profile } from "@/content/profile";

const icons = [Boxes, BrainCircuit, Cable, CloudCog, GraduationCap];

const GsrSection = () => (
  <section id="gsr" aria-labelledby="gsr-title" className="section border-t border-border">
    <div className="container-page">
      <SectionHeader id="gsr-title" eyebrow="Founder" title={profile.company.name} lead={gsr.intro} />

      <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {gsr.areas.map((a, i) => {
          const Icon = icons[i % icons.length];
          return (
            <Reveal key={a.title} delay={(i % 3) * 0.05} className="bg-card p-6">
              <Icon size={20} className="text-primary" aria-hidden="true" />
              <h3 className="mt-4 text-base font-semibold">{a.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{a.body}</p>
            </Reveal>
          );
        })}
        <Reveal delay={0.1} className="flex flex-col justify-between bg-surface-2 p-6">
          <p className="text-lg font-medium text-heading">“{gsr.tagline}”</p>
          <a
            href={profile.company.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 text-sm text-primary underline-offset-4 hover:underline"
          >
            gsrtechno.in <ArrowUpRight size={15} aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </Reveal>
      </div>
    </div>
  </section>
);

export default GsrSection;
