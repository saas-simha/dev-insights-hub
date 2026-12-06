import { motion } from "framer-motion";
import { ArrowDown, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import TechGlobe from "@/components/three/TechGlobe";
import { TECH } from "@/components/three/tech";

const roles = ["Full Stack Developer", "DevOps Engineer", "AI Builder", "Technical Trainer"];

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Ambient light */}
      <div className="absolute -top-40 -left-40 w-[36rem] h-[36rem] rounded-full bg-terminal-purple/20 blur-[140px] animate-pulse-glow" />
      <div
        className="absolute -bottom-40 -right-20 w-[32rem] h-[32rem] rounded-full bg-terminal-cyan/15 blur-[140px] animate-pulse-glow"
        style={{ animationDelay: "1.5s" }}
      />

      {/* 3D perspective grid floor */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] [perspective:500px] [mask-image:linear-gradient(to_top,black,transparent)]">
        <div className="absolute inset-x-[-50%] bottom-[-20%] h-[160%] grid-floor [transform:rotateX(62deg)] [transform-origin:bottom] motion-safe:animate-grid-move" />
      </div>

      <div className="container mx-auto px-6 pt-28 pb-16 relative z-10 grid lg:grid-cols-2 gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center lg:text-left order-2 lg:order-1"
        >
          <div className="inline-flex items-center gap-2 rounded-full glass-card px-4 py-2 mb-8">
            <Sparkles size={14} className="text-terminal-cyan" />
            <span className="font-mono text-xs sm:text-sm text-muted-foreground">AI · Full Stack · Cloud</span>
          </div>

          <h1 className="text-5xl md:text-7xl xl:text-8xl font-bold tracking-tight mb-6 leading-[0.95]">
            <span className="block text-foreground">Hi, I'm</span>
            <span className="block text-gradient text-3d">Narasimha</span>
          </h1>

          <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-6">
            {roles.map((role, i) => (
              <motion.span
                key={role}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="rounded-md border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs md:text-sm text-primary"
              >
                {role}
              </motion.span>
            ))}
          </div>

          <p className="max-w-xl mx-auto lg:mx-0 text-muted-foreground text-base md:text-lg leading-relaxed mb-10">
            Building CRM systems, developer tools and AI-powered applications.
            Passionate about automation, cloud infrastructure and empowering
            teams through technical training.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <Button asChild size="lg" className="btn-3d font-mono gap-2 px-8">
              <a href="#projects">
                <ArrowDown size={18} />
                View Projects
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="glass-card border-white/10 text-foreground hover:bg-white/5 hover:text-terminal-cyan font-mono gap-2 px-8"
            >
              <a href="#contact">
                <Mail size={18} />
                Contact
              </a>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative order-1 lg:order-2 h-80 sm:h-[26rem] lg:h-[38rem]"
        >
          <TechGlobe className="absolute inset-0 h-full w-full" />
          <p className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.25em] text-muted-foreground/70">
            drag to spin · {TECH.length} technologies
          </p>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <ArrowDown size={20} className="text-muted-foreground" />
        </motion.div>
      </motion.a>
    </section>
  );
};

export default HeroSection;
