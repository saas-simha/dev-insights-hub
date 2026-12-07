import { Reveal, SectionHeader } from "@/components/ui-kit";
import { training } from "@/content/profile";

const TrainingSection = () => (
  <section id="training" aria-labelledby="training-title" className="section border-t border-border bg-surface-2/40">
    <div className="container-page">
      <SectionHeader id="training-title" eyebrow="Training & mentorship" title="Teaching what I practise" lead={training.intro} />

      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <h3 className="mb-4 text-sm font-semibold">Topics I teach</h3>
          <dl className="divide-y divide-border rounded-lg border border-border bg-card">
            {training.topics.map((t) => (
              <div key={t.area} className="grid gap-2 px-5 py-4 sm:grid-cols-[13rem_1fr]">
                <dt className="text-sm text-muted-foreground">{t.area}</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {t.items.map((i) => (
                    <span key={i} className="tag text-foreground">
                      {i}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.1}>
          <h3 className="mb-4 text-sm font-semibold">How I teach</h3>
          <ol className="space-y-5">
            {training.approach.map((a, i) => (
              <li key={a.title} className="flex gap-4">
                <span className="font-mono text-sm text-primary" aria-hidden="true">
                  0{i + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold text-heading">{a.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{a.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </div>
  </section>
);

export default TrainingSection;
