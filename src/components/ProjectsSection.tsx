import { motion } from "framer-motion";
import { Building2, LayoutDashboard, ShoppingCart, Bot, ExternalLink, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: "CRM System",
    description: "Hospital CRM with dashboards for Owner, Admin, Doctor, Staff and Assistant. Full patient management, department assignment, and admin analytics.",
    icon: Building2,
    color: "text-terminal-cyan",
    borderColor: "hover:border-terminal-cyan/40",
    tags: ["React", "Spring Boot", "MySQL"],
    features: ["Patient Management", "Department Assignment", "Admin Dashboard"],
  },
  {
    title: "Task Management Boards",
    description: "A productivity board system similar to Trello for managing daily tasks with drag-and-drop functionality.",
    icon: LayoutDashboard,
    color: "text-terminal-amber",
    borderColor: "hover:border-terminal-amber/40",
    tags: ["React", "Node.js", "REST API"],
    features: ["Boards & Lists", "Task Reminders", "Daily Planning"],
  },
  {
    title: "Ecommerce Website",
    description: "Full stack ecommerce platform with product listing, cart management, and secure checkout flow.",
    icon: ShoppingCart,
    color: "text-terminal-pink",
    borderColor: "hover:border-terminal-pink/40",
    tags: ["React", "Spring Boot", "MySQL"],
    features: ["Product Listing", "Cart & Checkout", "Order Tracking"],
  },
  {
    title: "AI Agent",
    description: "An AI assistant integrated with ChatGPT that helps the developer stay updated, choose projects, and maintain a growth log.",
    icon: Bot,
    color: "text-terminal-green",
    borderColor: "hover:border-terminal-green/40",
    tags: ["React", "OpenAI API", "Node.js"],
    features: ["AI Tech Updates", "Project Suggestions", "Growth Log"],
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 md:py-32 bg-card/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mb-4" />
          <p className="text-muted-foreground max-w-xl mb-12">
            A selection of projects I've built — from enterprise CRM systems to AI-powered developer tools.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-6"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={item}
              className={`group rounded-xl border border-border bg-card p-6 transition-all ${project.borderColor} hover:card-glow`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`rounded-lg border border-border bg-secondary/50 p-2.5 ${project.color}`}>
                    <project.icon size={22} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{project.title}</h3>
                </div>
                <div className="flex gap-2">
                  <button className="text-muted-foreground hover:text-primary transition-colors" aria-label="View source">
                    <Github size={18} />
                  </button>
                  <button className="text-muted-foreground hover:text-primary transition-colors" aria-label="Open project">
                    <ExternalLink size={18} />
                  </button>
                </div>
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {project.description}
              </p>

              <ul className="space-y-1.5 mb-5">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-foreground">
                    <span className={`h-1.5 w-1.5 rounded-full bg-primary`} />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="font-mono text-xs bg-secondary text-secondary-foreground"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
