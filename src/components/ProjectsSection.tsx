import { motion } from "framer-motion";
import { Building2, LayoutDashboard, ShoppingCart, Bot } from "lucide-react";
import TiltCard from "@/components/three/TiltCard";

const projects = [
  {
    title: "CRM System",
    description: "Hospital CRM with dashboards for Owner, Admin, Doctor, Staff and Assistant. Full patient management, department assignment and admin analytics.",
    icon: Building2,
    accent: "--terminal-cyan",
    tags: ["React", "Spring Boot", "MySQL"],
    features: ["Patient Management", "Department Assignment", "Admin Dashboard"],
  },
  {
    title: "Task Management Boards",
    description: "A productivity board system similar to Trello for managing daily tasks with drag-and-drop functionality.",
    icon: LayoutDashboard,
    accent: "--terminal-amber",
    tags: ["React", "Node.js", "REST API"],
    features: ["Boards & Lists", "Task Reminders", "Daily Planning"],
  },
  {
    title: "Ecommerce Website",
    description: "Full stack ecommerce platform with product listing, cart management and secure checkout flow.",
    icon: ShoppingCart,
    accent: "--terminal-pink",
    tags: ["React", "Spring Boot", "MySQL"],
    features: ["Product Listing", "Cart & Checkout", "Order Tracking"],
  },
  {
    title: "AI Agent",
    description: "An AI assistant integrated with ChatGPT that helps the developer stay updated, choose projects and maintain a growth log.",
    icon: Bot,
    accent: "--terminal-green",
    tags: ["React", "OpenAI API", "Node.js"],
    features: ["AI Tech Updates", "Project Suggestions", "Growth Log"],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-kicker">02 — what i've built</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mb-12">
            A selection of projects I've built — from enterprise CRM systems to AI-powered developer tools.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40, rotateX: 20 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: (i % 2) * 0.12, ease: "easeOut" }}
            >
              <TiltCard className="group rounded-2xl p-7">
                {/* accent glow, clipped on its own layer so the card keeps its 3D depth */}
                <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-[inherit]">
                  <div
                    className="absolute -top-24 -right-24 h-56 w-56 rounded-full blur-[80px] opacity-30 transition-opacity duration-500 group-hover:opacity-60"
                    style={{ background: `hsl(var(${project.accent}))` }}
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="absolute right-6 top-4 font-mono text-6xl font-bold text-white/5 [transform:translateZ(10px)]"
                >
                  0{i + 1}
                </span>

                <div className="relative [transform-style:preserve-3d]">
                  <div
                    className="mb-5 inline-flex rounded-xl p-3 border border-white/10 [transform:translateZ(60px)]"
                    style={{
                      color: `hsl(var(${project.accent}))`,
                      background: `hsl(var(${project.accent}) / 0.12)`,
                      boxShadow: `0 12px 30px -8px hsl(var(${project.accent}) / 0.5)`,
                    }}
                  >
                    <project.icon size={26} />
                  </div>

                  <h3 className="text-2xl font-bold text-foreground mb-3 [transform:translateZ(45px)]">{project.title}</h3>

                  <p className="text-muted-foreground text-sm leading-relaxed mb-5 [transform:translateZ(30px)]">
                    {project.description}
                  </p>

                  <ul className="space-y-1.5 mb-6 [transform:translateZ(25px)]">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-foreground">
                        <span className="h-1.5 w-1.5 rounded-full" style={{ background: `hsl(var(${project.accent}))` }} />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 [transform:translateZ(35px)]">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-secondary-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
