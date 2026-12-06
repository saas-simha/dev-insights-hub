import { motion } from "framer-motion";
import { Code2, Server, Database, GitBranch, Cloud, Cpu, Palette, Workflow } from "lucide-react";
import TiltCard from "@/components/three/TiltCard";

const skills = [
  { name: "Java", icon: Code2, color: "text-terminal-amber" },
  { name: "Spring Boot", icon: Server, color: "text-terminal-green" },
  { name: "React.js", icon: Palette, color: "text-terminal-cyan" },
  { name: "MuleSoft", icon: Workflow, color: "text-terminal-pink" },
  { name: "DevOps", icon: GitBranch, color: "text-terminal-purple" },
  { name: "MySQL", icon: Database, color: "text-terminal-amber" },
  { name: "Cloud & CI/CD", icon: Cloud, color: "text-terminal-cyan" },
  { name: "AI & Automation", icon: Cpu, color: "text-terminal-green" },
];

/** Skills placed on a ring that spins in 3D around a glowing core. */
const SkillOrbit = () => (
  <div className="relative h-[340px] md:h-[420px] [perspective:1100px] [--r:150px] sm:[--r:190px] md:[--r:230px]">
    <div className="group absolute inset-0 [transform-style:preserve-3d] [transform:rotateX(-24deg)]">
      {/* Core sits inside the 3D scene so cards on the far side pass behind it */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative grid place-items-center h-28 w-28 md:h-36 md:w-36 motion-safe:animate-float">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-terminal-cyan via-terminal-purple to-terminal-pink blur-[2px] shadow-[0_0_90px_hsl(var(--terminal-purple)/0.7)]" />
          <span className="relative font-mono text-sm font-bold text-white drop-shadow">&lt;/skills&gt;</span>
        </div>
      </div>

      <div className="absolute inset-0 [transform-style:preserve-3d] motion-safe:animate-orbit group-hover:[animation-play-state:paused]">
        {skills.map((skill, i) => {
          const angle = (360 / skills.length) * i;
          return (
            <div
              key={skill.name}
              className="absolute left-1/2 top-1/2 [transform-style:preserve-3d]"
              style={{ transform: `rotateY(${angle}deg) translateZ(var(--r))` }}
            >
              {/* Undo the ring's rotation so every card keeps facing the viewer */}
              <div className="[transform-style:preserve-3d]" style={{ transform: `rotateY(${-angle}deg)` }}>
                <div className="[transform-style:preserve-3d] motion-safe:animate-orbit-reverse group-hover:[animation-play-state:paused]">
                  <div className="-translate-x-1/2 -translate-y-1/2 glass-card rounded-xl px-4 py-3 flex items-center gap-2 whitespace-nowrap shadow-[0_10px_40px_-10px_hsl(var(--terminal-purple)/0.5)]">
                    <skill.icon size={18} className={skill.color} />
                    <span className="font-mono text-sm text-foreground">{skill.name}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </div>
);

const AboutSection = () => {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-kicker">01 — who i am</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-12">
            <span className="text-gradient">About Me</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-5"
          >
            <p className="text-muted-foreground leading-relaxed">
              With <span className="text-terminal-cyan font-semibold">4+ years</span> of experience as a MuleSoft Developer,
              I specialize in building enterprise-grade integrations, API-led architectures and full-stack applications.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              My expertise spans Java, Spring Boot, React.js and DevOps tooling including
              Git, GitHub, Jenkins and Azure DevOps. I'm passionate about building systems that
              solve real problems — from hospital CRM platforms to AI-powered developer tools.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              As a Technical Trainer, I help developers level up their skills in modern web
              development, cloud infrastructure and AI-powered automation.
            </p>

            <TiltCard className="rounded-xl p-5 font-mono text-sm mt-6" max={8}>
              <div className="flex items-center gap-2 mb-3 [transform:translateZ(20px)]">
                <span className="h-3 w-3 rounded-full bg-destructive" />
                <span className="h-3 w-3 rounded-full bg-terminal-amber" />
                <span className="h-3 w-3 rounded-full bg-terminal-green" />
                <span className="ml-2 text-muted-foreground">about.sh</span>
              </div>
              <div className="text-muted-foreground space-y-1 [transform:translateZ(40px)]">
                <p><span className="text-terminal-cyan">$</span> cat experience.txt</p>
                <p className="text-foreground">→ MuleSoft Developer — 4+ years</p>
                <p className="text-foreground">→ Full Stack Engineer</p>
                <p className="text-foreground">→ DevOps & Cloud Enthusiast</p>
                <p className="text-foreground">→ Technical Trainer</p>
              </div>
            </TiltCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <SkillOrbit />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
