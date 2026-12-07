import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Name is too long."),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  subject: z.string().trim().max(150, "Subject is too long.").optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please write at least 10 characters.").max(4000, "Message is too long."),
});

export type ContactInput = z.infer<typeof contactSchema>;

/**
 * Builds a mailto: link for the visitor's own email app. The site has no
 * backend, so nothing is sent or stored by the website itself.
 */
export const buildMailto = (to: string, input: ContactInput) => {
  const subject = input.subject?.trim() || `Portfolio enquiry from ${input.name.trim()}`;
  const body = `${input.message.trim()}\n\n— ${input.name.trim()}\n${input.email.trim()}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

/** Opens the visitor's email app with the message pre-filled. */
export const openMailClient = (href: string) => {
  window.location.href = href;
};
