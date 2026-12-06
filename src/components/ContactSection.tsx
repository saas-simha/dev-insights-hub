import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, ArrowUpRight } from "lucide-react";
import TiltCard from "@/components/three/TiltCard";

const links = [
  { label: "Email", href: "mailto:narasimharao.gali1439@gmail.com", icon: Mail, value: "narasimharao.gali1439@gmail.com", accent: "--terminal-cyan" },
  { label: "Phone", href: "tel:+917981161781", icon: Phone, value: "+91 7981161781", accent: "--terminal-purple" },
  { label: "LinkedIn", href: "https://linkedin.com/in/galinarasimharao", icon: Linkedin, value: "linkedin.com/in/galinarasimharao", accent: "--terminal-pink" },
];

const ContactSection = () => {
  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[30rem] w-[30rem] rounded-full bg-terminal-purple/10 blur-[140px]" />
      <div className="container mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <p className="section-kicker">04 — say hello</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Get In Touch</span>
          </h2>
          <p className="text-muted-foreground mb-12">
            Have a project in mind or want to collaborate? Let's connect and build something great together.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
          {links.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="block"
            >
              <TiltCard className="group rounded-2xl p-6 text-center">
                <div
                  className="mx-auto mb-4 inline-flex rounded-xl p-3.5 border border-white/10 [transform:translateZ(50px)]"
                  style={{
                    color: `hsl(var(${link.accent}))`,
                    background: `hsl(var(${link.accent}) / 0.12)`,
                    boxShadow: `0 12px 30px -8px hsl(var(${link.accent}) / 0.6)`,
                  }}
                >
                  <link.icon size={24} />
                </div>
                <p className="font-mono text-sm text-muted-foreground mb-1 [transform:translateZ(30px)]">{link.label}</p>
                <p className="text-foreground font-medium text-sm break-all [transform:translateZ(30px)]">{link.value}</p>
                <ArrowUpRight
                  size={18}
                  className="absolute right-4 top-4 text-muted-foreground transition-colors group-hover:text-terminal-cyan"
                />
              </TiltCard>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
