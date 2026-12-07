import { ArrowUpRight } from "lucide-react";
import { Reveal, SectionHeader } from "@/components/ui-kit";
import { journal } from "@/content/profile";

/** Engineering journal. Renders nothing until genuine articles are added to `journal`. */
const JournalSection = () => {
  if (journal.length === 0) return null;

  return (
    <section id="journal" aria-labelledby="journal-title" className="section border-t border-border">
      <div className="container-page">
        <SectionHeader id="journal-title" eyebrow="Journal" title="Engineering journal" />
        <ul className="divide-y divide-border border-y border-border">
          {journal.map((post) => (
            <li key={post.href}>
              <Reveal>
                <a href={post.href} className="group grid gap-2 py-6 md:grid-cols-[10rem_1fr_auto]">
                  <time className="font-mono text-xs text-muted-foreground">{post.date}</time>
                  <div>
                    <h3 className="font-semibold group-hover:text-primary">{post.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{post.summary}</p>
                  </div>
                  <ArrowUpRight size={16} className="text-muted-foreground" aria-hidden="true" />
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default JournalSection;
