import { profile } from "@/content/profile";
import SectionLink from "@/components/SectionLink";

const Footer = () => (
  <footer className="border-t border-border py-10">
    <div className="container-page flex flex-col gap-4 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
      <p>
        © {new Date().getFullYear()} {profile.name} ·{" "}
        <a href={profile.company.url} target="_blank" rel="noopener noreferrer" className="hover:text-heading">
          {profile.company.name}
        </a>
      </p>
      <div className="flex gap-5">
        <a href={`mailto:${profile.email}`} className="hover:text-heading">
          Email
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-heading">
          LinkedIn
        </a>
        <SectionLink section="home" className="hover:text-heading">
          Back to top
        </SectionLink>
      </div>
    </div>
  </footer>
);

export default Footer;
