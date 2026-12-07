import { describe, expect, it } from "vitest";
import { certifications, experience, expertise, journal, profile } from "@/content/profile";
import { projects } from "@/content/projects";
import * as profileModule from "@/content/profile";
import * as projectsModule from "@/content/projects";

const allText = JSON.stringify({ ...profileModule, ...projectsModule });

describe("portfolio content follows the owner's decisions", () => {
  it("uses the confirmed contact details", () => {
    expect(profile.phone).toBe("+91 7981161781");
    expect(profile.phoneHref).toBe("tel:+917981161781");
    expect(profile.email).toBe("narasimharao.gali1439@gmail.com");
    expect(profile.linkedin).toBe("https://linkedin.com/in/galinarasimharao");
    expect(profile.company).toEqual({ name: "GSR Technologies", url: "https://gsrtechno.in" });
  });

  it("states 5+ years and never the outdated 4+", () => {
    expect(profile.yearsExperience).toBe("5+");
    expect(allText).not.toMatch(/4\+ years/);
  });

  it("lists the resume's employment history in order", () => {
    expect(experience.map((r) => [r.company, r.period])).toEqual([
      ["NTT DATA", "Oct 2024 – Present"],
      ["NTT DATA", "Oct 2023 – Sep 2024"],
      ["Apisero", "May 2021 – Sep 2023"],
    ]);
  });

  it("includes only the two approved certifications, dating only the verified one", () => {
    expect(certifications.map((c) => c.name)).toEqual([
      "MuleSoft Certified Developer – Level 1",
      "MuleSoft Certified Developer – Level 2",
    ]);
    expect(certifications[0].issued).toBe("October 2021");
    expect(certifications[1].issued).toBeUndefined();
  });

  it("publishes no repository links", () => {
    expect(allText).not.toMatch(/github\.com|gitlab\.com|bitbucket\.org/i);
  });

  it("does not publish a founding year for GSR Technologies", () => {
    expect(JSON.stringify(profileModule.gsr)).not.toMatch(/\b(19|20)\d{2}\b/);
  });

  it("drops skills with no supporting evidence", () => {
    const skills = expertise.flatMap((g) => g.skills.map((s) => s.name)).join(" ");
    expect(skills).not.toMatch(/Kubernetes|Terraform|LangChain/);
  });

  it("keeps the journal hidden until real articles exist", () => {
    expect(journal).toEqual([]);
  });
});

describe("project case studies", () => {
  it("covers the audited projects with unique slugs", () => {
    expect(projects.map((p) => p.name)).toEqual([
      "NoteAI",
      "NOPO",
      "Maag",
      "DocChat",
      "MediVault",
      "Query AI",
      "GuardianEye",
      "Entrix",
      "DevDeploy",
      "SmartTaskPro",
      "ML Pipeline Monitor",
    ]);
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
  });

  it("classifies projects as agreed in the audit", () => {
    const byKind = (k: string) => projects.filter((p) => p.kind === k).map((p) => p.slug);
    expect(byKind("product")).toEqual(["noteai", "nopo", "maag", "docchat", "medivault", "query-ai"]);
    expect(byKind("prototype")).toEqual(["guardianeye", "entrix", "devdeploy"]);
    expect(byKind("planned")).toEqual(["smarttaskpro", "ml-pipeline-monitor"]);
  });

  it.each(projects.map((p) => [p.name, p] as const))("%s has every case-study field", (_, p) => {
    for (const field of ["tagline", "status", "problem", "overview"] as const) expect(p[field].length).toBeGreaterThan(10);
    expect(p.architecture.length).toBeGreaterThan(0);
    expect(p.implementation.length).toBeGreaterThan(0);
    expect(p.features.length).toBeGreaterThan(0);
    expect(p.stack.length).toBeGreaterThan(0);
  });

  it("never presents planned work as built", () => {
    for (const p of projects.filter((x) => x.kind === "planned")) {
      expect(p.status).toMatch(/^Planned/);
      expect(p.status).not.toMatch(/\b(built|deployed|launched|live)\b/i);
    }
  });

  it("makes no production, customer or deployment claims", () => {
    expect(allText).not.toMatch(/\b(customers|clients use|in production at|testimonial|users worldwide)\b/i);
  });
});
