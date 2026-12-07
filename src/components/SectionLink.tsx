import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { scrollToSection } from "@/lib/scroll";

/**
 * Link to a section of the home page. On the home page it scrolls in place
 * (and works when clicked twice); elsewhere it navigates home first.
 */
const SectionLink = ({
  section,
  onNavigate,
  ...rest
}: { section: string; onNavigate?: () => void } & AnchorHTMLAttributes<HTMLAnchorElement>) => {
  const location = useLocation();
  const navigate = useNavigate();

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate?.();
    if (location.pathname === "/") {
      scrollToSection(section);
      window.history.replaceState(null, "", section === "home" ? "/" : `#${section}`);
    } else {
      navigate(section === "home" ? "/" : `/#${section}`);
    }
  };

  return <Link to={section === "home" ? "/" : `/#${section}`} onClick={onClick} {...rest} />;
};

export default SectionLink;
