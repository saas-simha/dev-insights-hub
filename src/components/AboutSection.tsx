import { Award, GraduationCap, MapPin } from "lucide-react";
import { Reveal, SectionHeader } from "@/components/ui-kit";
import SectionLink from "@/components/SectionLink";
import { about, certifications, profile } from "@/content/profile";

const AboutSection = () => (
  <section id="about" aria-labelledby="about-title" className="section border-t border-border">
    <div className="container-page">
      <SectionHeader id="about-title" eyebrow="About" title="Integration engineer, product builder, mentor" />

      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-5 text-base leading-relaxed text-muted-foreground">
          {about.background.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <p>
            {about.mentoring}{" "}
            <SectionLink section="training" className="text-primary underline-offset-4 hover:underline">
              More about my training work
            </SectionLink>
            .
          </p>

          <h3 className="pt-6 text-lg font-semibold">Engineering principles</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {about.principles.map((p) => (
              <div key={p.title} className="border-l-2 border-primary/50 pl-4">
                <p className="text-sm font-semibold text-heading">{p.title}</p>
                <p className="mt-1 text-sm leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="space-y-6">
          <div className="panel p-6">
            <h3 className="text-sm font-semibold">Career interests</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {about.interests.map((i) => (
                <li key={i} className="flex gap-2">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  {i}
                </li>
              ))}
            </ul>
          </div>

          <div className="panel p-6">
            <h3 className="flex items-center gap-2 text-sm font-semibold">
              <Award size={16} className="text-primary" aria-hidden="true" /> Certifications
            </h3>
            <ul className="mt-3 divide-y divide-border">
              {certifications.map((c) => (
                <li key={c.name} className="py-3 first:pt-0 last:pb-0">
                  <p className="text-sm font-medium text-heading">{c.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {c.issuer}
                    {c.issued ? ` · Issued ${c.issued}` : ""}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="panel p-6">
            <h3 className="flex items-center gap-2 text-sm font-semibold">
              <GraduationCap size={16} className="text-primary" aria-hidden="true" /> Education
            </h3>
            <p className="mt-3 text-sm font-medium text-heading">{about.education.degree}</p>
            <p className="text-sm text-muted-foreground">{about.education.institution}</p>
            <p className="text-xs text-muted-foreground">{about.education.period}</p>
          </div>

          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin size={16} aria-hidden="true" /> {profile.location}
          </p>
        </Reveal>
      </div>
    </div>
  </section>
);

export default AboutSection;
