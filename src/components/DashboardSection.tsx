import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, Lightbulb, BookOpen, Newspaper, TrendingUp, Search, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const queryData = [
  { topic: "DevOps & CI/CD", count: 42, trend: "+12%" },
  { topic: "React Patterns", count: 38, trend: "+8%" },
  { topic: "AI & ML", count: 35, trend: "+22%" },
  { topic: "Spring Boot", count: 28, trend: "+5%" },
  { topic: "System Design", count: 21, trend: "+15%" },
];

const recommendedProject = {
  title: "DevOps Automation Dashboard",
  reason: "Based on your recent focus on DevOps & CI/CD topics, building a dashboard to automate deployment pipelines would strengthen your portfolio.",
  confidence: 87,
};

const learningItems = [
  { skill: "Kubernetes", progress: 72, color: "bg-terminal-cyan" },
  { skill: "Terraform", progress: 55, color: "bg-terminal-green" },
  { skill: "LangChain", progress: 40, color: "bg-terminal-purple" },
  { skill: "Docker Compose", progress: 85, color: "bg-terminal-amber" },
];

const aiUpdates = [
  { title: "GPT-5 Released with Enhanced Reasoning", date: "Mar 2026", tag: "LLM" },
  { title: "LangGraph 2.0 — Multi-Agent Orchestration", date: "Feb 2026", tag: "Agents" },
  { title: "Deno 5 Ships with Native AI Bindings", date: "Feb 2026", tag: "Runtime" },
  { title: "Vercel AI SDK Adds Streaming Tool Calls", date: "Jan 2026", tag: "Tools" },
];

const DashboardSection = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // In a real app, this would log the query and trigger AI analysis
      setSearchQuery("");
    }
  };

  return (
    <section id="dashboard" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-kicker">03 — learning in public</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Developer Dashboard</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mb-12">
            A self-improving dashboard that tracks learning, analyzes queries, and recommends projects.
          </p>
        </motion.div>

        {/* Search bar */}
        <motion.form
          onSubmit={handleSearch}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative mb-10 max-w-2xl"
        >
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Ask the AI agent anything..."
            className="w-full rounded-lg glass-card px-12 py-3 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
          <Sparkles size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-primary animate-pulse-glow" />
        </motion.form>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Daily Query Analyzer */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-xl glass-card p-6 transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="rounded-lg bg-secondary/50 p-2 text-terminal-cyan">
                <BarChart3 size={20} />
              </div>
              <h3 className="text-lg font-bold text-foreground">Daily Query Analyzer</h3>
            </div>
            <div className="space-y-4">
              {queryData.map((q, i) => (
                <div key={q.topic} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-foreground font-mono">{q.topic}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">{q.count} queries</span>
                      <span className="text-primary text-xs font-mono flex items-center gap-0.5">
                        <TrendingUp size={12} />
                        {q.trend}
                      </span>
                    </div>
                  </div>
                  <div className="h-1.5 rounded-full bg-secondary">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(q.count / 42) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: i * 0.1 }}
                      className="h-full rounded-full bg-primary"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recommended Project */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-xl border border-primary/30 bg-card p-6 card-glow"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="rounded-lg bg-secondary/50 p-2 text-terminal-green">
                <Lightbulb size={20} />
              </div>
              <h3 className="text-lg font-bold text-foreground">Recommended Project</h3>
              <Badge className="ml-auto bg-primary/10 text-primary font-mono text-xs border-primary/20">
                {recommendedProject.confidence}% match
              </Badge>
            </div>
            <h4 className="text-xl font-bold text-foreground mb-3">{recommendedProject.title}</h4>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              {recommendedProject.reason}
            </p>
            <div className="rounded-lg border border-border bg-secondary/30 p-4 font-mono text-sm">
              <div className="flex items-center gap-2 mb-2 text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-terminal-green animate-pulse-glow" />
                AI Agent Analysis
              </div>
              <p className="text-foreground text-xs leading-relaxed">
                <span className="text-primary">→</span> High interest in DevOps topics detected<br />
                <span className="text-primary">→</span> 42 DevOps-related queries this month<br />
                <span className="text-primary">→</span> Suggesting automation dashboard project
              </p>
            </div>
          </motion.div>

          {/* Learning Tracker */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="rounded-xl glass-card p-6 transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="rounded-lg bg-secondary/50 p-2 text-terminal-purple">
                <BookOpen size={20} />
              </div>
              <h3 className="text-lg font-bold text-foreground">Learning Tracker</h3>
            </div>
            <div className="space-y-5">
              {learningItems.map((skill) => (
                <div key={skill.skill} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-mono text-foreground">{skill.skill}</span>
                    <span className="text-muted-foreground">{skill.progress}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-secondary">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={`h-full rounded-full ${skill.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* AI Technology Updates */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="rounded-xl glass-card p-6 transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="rounded-lg bg-secondary/50 p-2 text-terminal-amber">
                <Newspaper size={20} />
              </div>
              <h3 className="text-lg font-bold text-foreground">AI Technology Updates</h3>
            </div>
            <div className="space-y-3">
              {aiUpdates.map((update) => (
                <div
                  key={update.title}
                  className="group flex items-start gap-3 rounded-lg border border-border bg-secondary/20 p-3 transition-all hover:border-primary/30"
                >
                  <div className="mt-0.5">
                    <Sparkles size={14} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{update.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{update.date}</p>
                  </div>
                  <Badge variant="secondary" className="font-mono text-xs shrink-0">
                    {update.tag}
                  </Badge>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DashboardSection;
