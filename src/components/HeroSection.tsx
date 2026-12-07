import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ApiLedScene from "@/components/visual/ApiLedScene";
import SectionLink from "@/components/SectionLink";
import { certifications, experience, profile } from "@/content/profile";

const facts = [
  { value: `${profile.yearsExperience} years`, label: "MuleSoft integration" },
  { value: `${certifications.length} certifications`, label: "MuleSoft Developer L1 & L2" },
  { value: [...new Set(experience.map((r) => r.company))].join(" · "), label: "Enterprise experience" },
];

const HeroSection = () => (
  <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
    {/* restrained backdrop: a faint blueprint grid fading out */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(hsl(var(--border))_1px,transparent_1px),linear-gradient(90deg,hsl(var(--border))_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_70%_60%_at_60%_40%,black,transparent)]"
    />

    <div className="container-page relative grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}>
        <p className="eyebrow">{profile.name}</p>
        <h1 id="hero-title" className="text-4xl font-semibold leading-[1.1] sm:text-5xl lg:text-[3.25rem]">
          Engineering enterprise systems.
          <span className="block text-muted-foreground">Building intelligent solutions.</span>
        </h1>
        <p className="mt-6 text-sm font-medium text-heading">{profile.roles.join("  ·  ")}</p>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">{profile.summary}</p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" className="gap-2">
            <SectionLink section="projects">
              View my work <ArrowRight size={16} aria-hidden="true" />
            </SectionLink>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-border bg-transparent hover:bg-secondary">
            <SectionLink section="contact">Contact me</SectionLink>
          </Button>
        </div>

        <dl className="mt-12 grid gap-6 border-t border-border pt-6 sm:grid-cols-3">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="text-xs text-muted-foreground">{f.label}</dt>
              <dd className="mt-1 text-sm font-semibold text-heading">{f.value}</dd>
            </div>
          ))}
        </dl>
      </motion.div>

      <motion.figure initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.2 }} className="relative">
        <div className="panel relative aspect-[16/11] w-full overflow-hidden bg-surface-2 lg:aspect-[5/4]">
          <ApiLedScene className="absolute inset-0 h-full w-full" />
        </div>
        <figcaption className="mt-3 text-xs text-muted-foreground">
          API-led connectivity — the integration pattern I design and support: Experience, Process and System APIs
          between channels and enterprise systems.
        </figcaption>
      </motion.figure>
    </div>
  </section>
);

export default HeroSection;
