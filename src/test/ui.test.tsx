import { describe, expect, it, vi, beforeEach } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import Index from "@/pages/Index";
import ProjectPage from "@/pages/ProjectPage";
import { projects } from "@/content/projects";
import { buildMailto, contactSchema } from "@/lib/contact";

const openMailClient = vi.fn();
vi.mock("@/lib/contact", async (orig) => ({
  ...(await orig<typeof import("@/lib/contact")>()),
  openMailClient: (href: string) => openMailClient(href),
}));

const renderAt = (path: string) =>
  render(
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />
        </Routes>
      </MemoryRouter>
    </ThemeProvider>,
  );

const HOME_ORDER = ["home", "about", "expertise", "projects", "labs", "experience", "training", "gsr", "contact"];

describe("home page", () => {
  it("renders every approved section and hides the empty journal", () => {
    const { container } = renderAt("/");
    for (const id of ["home", "about", "experience", "expertise", "projects", "labs", "training", "gsr", "contact"]) {
      expect(container.querySelector(`section#${id}`), id).not.toBeNull();
    }
    expect(container.querySelector("#journal")).toBeNull();
  });

  it("shows About right after the hero, then skills and work", () => {
    const { container } = renderAt("/");
    const ids = [...container.querySelectorAll("main > section")].map((el) => el.id);
    expect(ids).toEqual(HOME_ORDER);
  });

  it("orders the navigation the same way as the page", () => {
    renderAt("/");
    const nav = screen.getByRole("navigation", { name: "Main" });
    const ids = within(nav)
      .getAllByRole("link")
      .map((a) => a.getAttribute("href")!.replace(/^\/#?/, "") || "home")
      .filter((id, i, all) => all.indexOf(id) === i);
    expect(ids).toEqual(HOME_ORDER);
  });

  it("starts in the light theme and toggles to dark and back", () => {
    localStorage.clear();
    document.documentElement.className = "";
    renderAt("/");
    expect(document.documentElement).not.toHaveClass("dark");
    fireEvent.click(screen.getByRole("button", { name: "Switch to dark theme" }));
    expect(document.documentElement).toHaveClass("dark");
    fireEvent.click(screen.getByRole("button", { name: "Switch to light theme" }));
    expect(document.documentElement).not.toHaveClass("dark");
  });

  it("describes the technology globe for screen readers", () => {
    renderAt("/");
    const globe = screen.getByRole("img", { name: /Rotating globe of technologies/ });
    for (const name of ["MuleSoft", "Java", "Spring Boot", "React", "Docker", "Ollama"]) {
      expect(globe.getAttribute("aria-label")).toContain(name);
    }
  });

  it("has one h1 and the approved headline", () => {
    renderAt("/");
    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent("Engineering enterprise systems.Building intelligent solutions.");
  });

  it("navigation links point at every section", () => {
    renderAt("/");
    const nav = screen.getByRole("navigation", { name: "Main" });
    const hrefs = within(nav)
      .getAllByRole("link")
      .map((a) => a.getAttribute("href"));
    for (const id of ["about", "experience", "expertise", "projects", "labs", "training", "gsr", "contact"]) {
      expect(hrefs).toContain(`/#${id}`);
    }
    expect(hrefs).not.toContain("/#journal");
  });

  it("mobile menu opens and closes", () => {
    renderAt("/");
    const toggle = screen.getByRole("button", { name: "Open menu" });
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(document.getElementById("mobile-nav")).not.toBeNull();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(document.getElementById("mobile-nav")).toBeNull();
  });

  it("filters projects by stage", () => {
    renderAt("/");
    const section = document.getElementById("projects")!;
    fireEvent.click(within(section).getByRole("button", { name: /Prototypes/ }));
    const names = within(section)
      .getAllByRole("heading", { level: 3 })
      .map((h) => h.textContent);
    expect(names).toEqual(["GuardianEye", "Entrix", "DevDeploy"]);
  });

  it("labels the NoteAI workspace as a demonstration with sample data", () => {
    renderAt("/");
    fireEvent.mouseDown(screen.getByRole("tab", { name: /AI & Innovation Lab/ }));
    expect(screen.getByText(/sample data, not real activity/i)).toBeInTheDocument();
  });

  it("publishes no repository links anywhere on the page", () => {
    const { container } = renderAt("/");
    const links = [...container.querySelectorAll("a")].map((a) => a.getAttribute("href") ?? "");
    expect(links.filter((h) => /github|gitlab|bitbucket/i.test(h))).toEqual([]);
  });

  it("shows the confirmed phone number as a working tel: link", () => {
    renderAt("/");
    const phone = screen.getByRole("link", { name: /\+91 7981161781/ });
    expect(phone).toHaveAttribute("href", "tel:+917981161781");
  });
});

describe("contact form", () => {
  beforeEach(() => openMailClient.mockClear());

  it("shows validation errors and does not open the mail app when empty", () => {
    renderAt("/");
    fireEvent.click(screen.getByRole("button", { name: "Compose email" }));
    expect(screen.getByText("Please enter your name.")).toBeInTheDocument();
    expect(screen.getByText("Please enter a valid email address.")).toBeInTheDocument();
    expect(screen.getByLabelText("Name")).toHaveAttribute("aria-invalid", "true");
    expect(openMailClient).not.toHaveBeenCalled();
  });

  it("opens a pre-filled email when valid", () => {
    renderAt("/");
    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Asha Rao" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "asha@example.com" } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Interested in an integration project." } });
    fireEvent.click(screen.getByRole("button", { name: "Compose email" }));
    expect(openMailClient).toHaveBeenCalledTimes(1);
    const href = openMailClient.mock.calls[0][0] as string;
    expect(href.startsWith("mailto:narasimharao.gali1439@gmail.com?")).toBe(true);
    expect(decodeURIComponent(href)).toContain("Interested in an integration project.");
  });

  it("schema and mailto builder encode safely", () => {
    expect(contactSchema.safeParse({ name: "A", email: "x", message: "short" }).success).toBe(false);
    const href = buildMailto("me@example.com", { name: "Ann", email: "a@b.co", subject: "Hi & bye?", message: "Line one\nLine two" });
    expect(href).toBe(
      "mailto:me@example.com?subject=Hi%20%26%20bye%3F&body=Line%20one%0ALine%20two%0A%0A%E2%80%94%20Ann%0Aa%40b.co",
    );
  });
});

describe("case study pages", () => {
  it.each(projects.map((p) => [p.slug, p.name] as const))("/projects/%s renders", (slug, name) => {
    renderAt(`/projects/${slug}`);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(name);
    expect(screen.getByText("Private — not published")).toBeInTheDocument();
  });

  it("unknown project shows not found", () => {
    renderAt("/projects/does-not-exist");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Page not found");
  });
});
