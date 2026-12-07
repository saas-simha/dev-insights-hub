import { useState, type FormEvent } from "react";
import { Linkedin, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, SectionHeader } from "@/components/ui-kit";
import { profile } from "@/content/profile";
import { buildMailto, contactSchema, openMailClient, type ContactInput } from "@/lib/contact";

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "Phone", value: profile.phone, href: profile.phoneHref, icon: Phone },
  { label: "LinkedIn", value: profile.linkedinLabel, href: profile.linkedin, icon: Linkedin, external: true },
];

type Errors = Partial<Record<keyof ContactInput, string>>;

const fieldClass =
  "mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-heading placeholder:text-muted-foreground aria-[invalid=true]:border-red-600 dark:aria-[invalid=true]:border-red-400";

const ContactSection = () => {
  const [values, setValues] = useState<ContactInput>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<string | null>(null);

  const set = (k: keyof ContactInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactInput;
        next[key] ??= issue.message;
      }
      setErrors(next);
      setStatus("Please correct the highlighted fields.");
      const first = Object.keys(next)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    setErrors({});
    openMailClient(buildMailto(profile.email, parsed.data));
    setStatus("Your email app should open with the message ready to send. If it doesn't, email me directly at " + profile.email + ".");
  };

  const field = (k: keyof ContactInput, label: string, props: Record<string, unknown> = {}, textarea = false) => {
    const id = `contact-${k}`;
    const common = {
      id,
      name: k,
      value: values[k] ?? "",
      onChange: set(k),
      "aria-invalid": errors[k] ? true : undefined,
      "aria-describedby": errors[k] ? `${id}-error` : undefined,
      className: fieldClass,
      ...props,
    };
    return (
      <div>
        <label htmlFor={id} className="text-sm text-heading">
          {label}
        </label>
        {textarea ? <textarea rows={5} {...common} /> : <input {...common} />}
        {errors[k] && (
          <p id={`${id}-error`} className="mt-1 text-xs text-red-600 dark:text-red-400">
            {errors[k]}
          </p>
        )}
      </div>
    );
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="section border-t border-border bg-surface-2/40">
      <div className="container-page">
        <SectionHeader
          id="contact-title"
          eyebrow="Contact"
          title="Let's talk"
          lead="For integration work, product collaboration, training or a conversation about engineering — reach out directly or send a message."
        />

        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <ul className="space-y-3">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="panel flex items-center gap-4 p-4 transition-colors hover:border-primary/40"
                  >
                    <c.icon size={18} className="shrink-0 text-primary" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block text-xs text-muted-foreground">{c.label}</span>
                      <span className="block break-all text-sm text-heading">{c.value}</span>
                    </span>
                    {c.external && <span className="sr-only">(opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted-foreground">{profile.location}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <form noValidate onSubmit={submit} className="panel space-y-4 p-6" aria-labelledby="contact-form-title">
              <h3 id="contact-form-title" className="text-base font-semibold">
                Send a message
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {field("name", "Name", { autoComplete: "name" })}
                {field("email", "Email", { type: "email", autoComplete: "email" })}
              </div>
              {field("subject", "Subject (optional)")}
              {field("message", "Message", {}, true)}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-muted-foreground">Opens your email app. Nothing is stored on this website.</p>
                <Button type="submit">Compose email</Button>
              </div>
              <p role="status" aria-live="polite" className="text-sm text-muted-foreground">
                {status}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
