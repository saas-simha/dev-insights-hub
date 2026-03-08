import { Terminal } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-8">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 font-mono text-sm text-muted-foreground">
          <Terminal size={16} className="text-primary" />
          <span>dev.portfolio © {new Date().getFullYear()}</span>
        </div>
        <p className="font-mono text-xs text-muted-foreground">
          Built with React + Tailwind CSS
        </p>
      </div>
    </footer>
  );
};

export default Footer;
