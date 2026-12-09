import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { journal, profile } from "@/content/profile";
import SectionLink from "@/components/SectionLink";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "projects", label: "Projects" },
  { id: "labs", label: "Labs" },
  { id: "experience", label: "Experience" },
  { id: "training", label: "Training" },
  { id: "gsr", label: "GSR Technologies" },
  ...(journal.length ? [{ id: "journal", label: "Journal" }] : []),
  { id: "contact", label: "Contact" },
];

/** Light/dark switch. Renders a neutral placeholder until mounted to avoid a hydration flash. */
const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";
  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? "light" : "dark")}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      title={dark ? "Light theme" : "Dark theme"}
      className="rounded-md border border-border p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-heading"
    >
      {dark ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
    </button>
  );
};

/** Tracks which home-page section is currently in view. */
const useActiveSection = (enabled: boolean) => {
  const [active, setActive] = useState("home");
  useEffect(() => {
    if (!enabled || typeof IntersectionObserver === "undefined") return;
    const els = NAV_ITEMS.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enabled]);
  return active;
};

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const active = useActiveSection(onHome);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200",
        scrolled || open ? "border-border bg-background/90 backdrop-blur-md" : "border-transparent bg-transparent",
      )}
    >
      <nav aria-label="Main" className="container-page flex h-16 items-center justify-between gap-6">
        <SectionLink section="home" className="flex items-center gap-2.5 shrink-0" aria-label={`${profile.name}, home`}>
          <span className="grid h-8 w-8 place-items-center rounded-md border border-primary/40 bg-primary/10 font-mono text-xs font-semibold text-primary">
            GN
          </span>
          <span className="text-sm font-semibold text-heading">{profile.name}</span>
        </SectionLink>

        <ul className="hidden xl:flex items-center gap-0.5 ml-auto">
          {NAV_ITEMS.map((item) => {
            const isActive = onHome && active === item.id;
            return (
              <li key={item.id}>
                <SectionLink
                  section={item.id}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "inline-flex flex-col items-center rounded-md px-2.5 pt-2 pb-1.5 text-sm transition-colors",
                    isActive ? "text-heading" : "text-muted-foreground hover:text-heading",
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn("mt-1 block h-px w-full bg-primary transition-opacity", isActive ? "opacity-100" : "opacity-0")}
                  />
                </SectionLink>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="xl:hidden -mr-2 rounded-md p-2 text-muted-foreground hover:text-heading"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-nav" className="xl:hidden border-t border-border bg-background">
          <ul className="container-page grid gap-1 py-4 sm:grid-cols-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <SectionLink
                  section={item.id}
                  onNavigate={() => setOpen(false)}
                  aria-current={onHome && active === item.id ? "location" : undefined}
                  className={cn(
                    "block rounded-md px-3 py-2.5 text-sm",
                    onHome && active === item.id ? "bg-secondary text-heading" : "text-muted-foreground hover:bg-secondary/60 hover:text-heading",
                  )}
                >
                  {item.label}
                </SectionLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
