import { useState, type FormEvent } from "react";
import { BookOpen, CheckCircle2, Circle, FolderKanban, ListChecks, Send, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Interactive demonstration of the NoteAI workspace UI.
 * All content below is SAMPLE DATA, not the owner's real activity, and the
 * component labels itself as such. It replaces the former "Developer
 * Dashboard", which showed hard-coded statistics as if they were real.
 */

const SAMPLE_TASKS = [
  { id: 1, title: "Draft API contract for customer sync", project: "Sample project A" },
  { id: 2, title: "Review role permissions for viewers", project: "Sample project A" },
  { id: 3, title: "Write runbook for email retries", project: "Sample project B" },
  { id: 4, title: "Prepare workshop exercise on REST APIs", project: "Sample project C" },
];

const VIEWS = [
  { id: "tasks", label: "Tasks", icon: ListChecks },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "knowledge", label: "Knowledge", icon: BookOpen },
] as const;

type View = (typeof VIEWS)[number]["id"];

const NoteAiWorkspaceDemo = () => {
  const [view, setView] = useState<View>("tasks");
  const [done, setDone] = useState<number[]>([3]);
  const [question, setQuestion] = useState("");
  const [reply, setReply] = useState<string | null>(null);

  const ask = (e: FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    setReply(
      "This is a demonstration, so the assistant gives a fixed reply. In NoteAI the assistant works inside your organisation's data and permissions, and only takes actions you authorise.",
    );
    setQuestion("");
  };

  const projectsList = [...new Set(SAMPLE_TASKS.map((t) => t.project))];

  return (
    <div className="panel overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface-2 px-4 py-3">
        <p className="text-sm font-semibold text-heading">NoteAI workspace</p>
        <p className="inline-flex items-center gap-1.5 rounded border border-amber-500/40 bg-amber-400/10 px-2 py-0.5 text-xs font-medium text-amber-800 dark:text-amber-300">
          <TriangleAlert size={13} aria-hidden="true" /> Interactive demonstration · sample data, not real activity
        </p>
      </div>

      <div className="grid md:grid-cols-[11rem_1fr]">
        <nav aria-label="Demo workspace views" className="flex gap-1 border-b border-border p-2 md:flex-col md:border-b-0 md:border-r">
          {VIEWS.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setView(v.id)}
              aria-pressed={view === v.id}
              className={cn(
                "flex items-center gap-2 rounded-md px-3 py-2 text-sm",
                view === v.id ? "bg-secondary text-heading" : "text-muted-foreground hover:text-heading",
              )}
            >
              <v.icon size={15} aria-hidden="true" /> {v.label}
            </button>
          ))}
        </nav>

        <div className="p-4 sm:p-5">
          {view === "tasks" && (
            <ul className="space-y-2">
              {SAMPLE_TASKS.map((t) => {
                const isDone = done.includes(t.id);
                return (
                  <li key={t.id}>
                    <button
                      type="button"
                      onClick={() => setDone((d) => (isDone ? d.filter((x) => x !== t.id) : [...d, t.id]))}
                      aria-pressed={isDone}
                      className="flex w-full items-start gap-3 rounded-md border border-border bg-card px-3 py-2.5 text-left hover:border-primary/40"
                    >
                      {isDone ? (
                        <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                      ) : (
                        <Circle size={18} className="mt-0.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                      )}
                      <span>
                        <span className={cn("block text-sm", isDone ? "text-muted-foreground line-through" : "text-heading")}>
                          {t.title}
                        </span>
                        <span className="text-xs text-muted-foreground">{t.project}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          {view === "projects" && (
            <ul className="grid gap-2 sm:grid-cols-3">
              {projectsList.map((p) => {
                const tasks = SAMPLE_TASKS.filter((t) => t.project === p);
                const completed = tasks.filter((t) => done.includes(t.id)).length;
                return (
                  <li key={p} className="rounded-md border border-border bg-card p-3">
                    <p className="text-sm font-medium text-heading">{p}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {completed} of {tasks.length} sample tasks done
                    </p>
                  </li>
                );
              })}
            </ul>
          )}

          {view === "knowledge" && (
            <ul className="space-y-2 text-sm">
              {["Sample note: API versioning guideline", "Sample note: incident review template", "Sample note: onboarding checklist"].map((n) => (
                <li key={n} className="rounded-md border border-border bg-card px-3 py-2.5 text-muted-foreground">
                  {n}
                </li>
              ))}
            </ul>
          )}

          <form onSubmit={ask} className="mt-5 flex gap-2">
            <label htmlFor="demo-ask" className="sr-only">
              Ask the demonstration assistant
            </label>
            <input
              id="demo-ask"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask the assistant (demo)…"
              className="h-10 min-w-0 flex-1 rounded-md border border-input bg-background px-3 text-sm text-heading placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              className="inline-flex h-10 items-center gap-1.5 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              <Send size={14} aria-hidden="true" /> Ask
            </button>
          </form>
          {reply && (
            <p role="status" className="mt-3 rounded-md border border-border bg-secondary/50 p-3 text-sm text-muted-foreground">
              {reply}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default NoteAiWorkspaceDemo;
