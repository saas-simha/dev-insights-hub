import { motion } from "framer-motion";
import { Code2, Server, GraduationCap, Database, GitBranch, Cloud, Cpu, Palette } from "lucide-react";

const skills = [
  { name: "Java", icon: Code2, color: "text-terminal-amber" },
  { name: "Spring Boot", icon: Server, color: "text-terminal-green" },
  { name: "React.js", icon: Palette, color: "text-terminal-cyan" },
  { name: "HTML/CSS/JS", icon: Code2, color: "text-terminal-pink" },
  { name: "DevOps", icon: GitBranch, color: "text-terminal-purple" },
  { name: "MySQL", icon: Database, color: "text-terminal-amber" },
  { name: "Cloud & CI/CD", icon: Cloud, color: "text-terminal-cyan" },
  { name: "AI & Automation", icon: Cpu, color: "text-terminal-green" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const AboutSection = () => {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">About Me</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mb-8" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-5"
          >
            <p className="text-muted-foreground leading-relaxed">
              With <span className="text-primary font-semibold">4+ years</span> of experience as a MuleSoft Developer, 
              I specialize in building enterprise-grade integrations, API-led architectures, and full-stack applications.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              My expertise spans across Java, Spring Boot, React.js, and DevOps tooling including 
              Git, GitHub, Jenkins, and Azure DevOps. I'm passionate about building systems that 
              solve real problems — from hospital CRM platforms to AI-powered developer tools.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              As a Technical Trainer, I help developers level up their skills in modern web 
              development, cloud infrastructure, and AI-powered automation.
            </p>

            {/* Terminal-style card */}
            <div className="rounded-lg border border-border bg-card p-4 font-mono text-sm mt-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-3 w-3 rounded-full bg-destructive" />
                <span className="h-3 w-3 rounded-full bg-terminal-amber" />
                <span className="h-3 w-3 rounded-full bg-terminal-green" />
                <span className="ml-2 text-muted-foreground">about.sh</span>
              </div>
              <div className="text-muted-foreground space-y-1">
                <p><span className="text-primary">$</span> cat experience.txt</p>
                <p className="text-foreground">→ MuleSoft Developer — 4 years</p>
                <p className="text-foreground">→ Full Stack Engineer</p>
                <p className="text-foreground">→ DevOps & Cloud Enthusiast</p>
                <p className="text-foreground">→ Technical Trainer</p>
              </div>
            </div>
          </motion.div>

          {/* Skills grid */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 gap-3"
          >
            {skills.map((skill) => (
              <motion.div
                key={skill.name}
                variants={item}
                className="group rounded-lg border border-border bg-card p-4 transition-all hover:border-primary/40 hover:card-glow cursor-default"
              >
                <skill.icon size={22} className={`${skill.color} mb-2 transition-transform group-hover:scale-110`} />
                <p className="font-mono text-sm text-foreground">{skill.name}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
