import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, ArrowUpRight } from "lucide-react";

const links = [
  { label: "Email", href: "mailto:narasimharao.gali1439@gmail.com", icon: Mail, value: "narasimharao.gali1439@gmail.com" },
  { label: "Phone", href: "tel:+917981161781", icon: Phone, value: "+91 7981161781" },
  { label: "LinkedIn", href: "https://linkedin.com/in/galinarasimharao", icon: Linkedin, value: "linkedin.com/in/galinarasimharao" },
];

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 md:py-32 bg-card/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Get In Touch</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mb-8 mx-auto" />
          <p className="text-muted-foreground mb-12">
            Have a project in mind or want to collaborate? Let's connect and build something great together.
          </p>

          <div className="grid gap-4">
            {links.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group flex items-center justify-between rounded-lg border border-border bg-card p-5 transition-all hover:border-primary/40 hover:card-glow"
              >
                <div className="flex items-center gap-4">
                  <div className="rounded-lg bg-secondary/50 p-2.5 text-primary">
                    <link.icon size={20} />
                  </div>
                  <div className="text-left">
                    <p className="font-mono text-sm text-muted-foreground">{link.label}</p>
                    <p className="text-foreground font-medium">{link.value}</p>
                  </div>
                </div>
                <ArrowUpRight size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
