/**
 * The technologies shown in the 3D scenes, drawn as "periodic table" tiles:
 * a two-letter symbol, the full name and a brand-ish hue.
 */
export interface Tech {
  sym: string;
  name: string;
  /** HSL triplet */
  h: number;
  s: number;
  l: number;
}

export const TECH: Tech[] = [
  { sym: "Jv", name: "Java", h: 25, s: 90, l: 58 },
  { sym: "Sb", name: "Spring Boot", h: 100, s: 60, l: 52 },
  { sym: "Mu", name: "MuleSoft", h: 200, s: 90, l: 55 },
  { sym: "Re", name: "React", h: 190, s: 95, l: 60 },
  { sym: "Ts", name: "TypeScript", h: 211, s: 80, l: 60 },
  { sym: "Js", name: "JavaScript", h: 50, s: 95, l: 58 },
  { sym: "Nd", name: "Node.js", h: 120, s: 50, l: 52 },
  { sym: "Ap", name: "REST APIs", h: 280, s: 70, l: 68 },
  { sym: "My", name: "MySQL", h: 195, s: 65, l: 55 },
  { sym: "Gt", name: "Git", h: 10, s: 85, l: 60 },
  { sym: "Gh", name: "GitHub", h: 0, s: 0, l: 88 },
  { sym: "Jk", name: "Jenkins", h: 0, s: 70, l: 60 },
  { sym: "Az", name: "Azure DevOps", h: 210, s: 100, l: 58 },
  { sym: "Dk", name: "Docker", h: 205, s: 90, l: 58 },
  { sym: "K8", name: "Kubernetes", h: 222, s: 75, l: 63 },
  { sym: "Tf", name: "Terraform", h: 260, s: 70, l: 68 },
  { sym: "Ci", name: "CI / CD", h: 170, s: 75, l: 52 },
  { sym: "Ai", name: "OpenAI", h: 160, s: 60, l: 55 },
  { sym: "Lc", name: "LangChain", h: 140, s: 55, l: 55 },
  { sym: "Ag", name: "AI Agents", h: 300, s: 80, l: 68 },
  { sym: "Ht", name: "HTML5", h: 15, s: 90, l: 60 },
  { sym: "Cs", name: "CSS3", h: 225, s: 80, l: 63 },
  { sym: "Tw", name: "Tailwind", h: 188, s: 85, l: 55 },
];

const hsla = (t: Tech, a: number, dl = 0) => `hsla(${t.h}, ${t.s}%, ${Math.min(95, t.l + dl)}%, ${a})`;

const roundRect = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
};

/**
 * Pre-renders one tile per technology to an off-screen canvas, so the
 * animated scenes only need a cheap drawImage per tile per frame.
 */
export const buildTechSprites = (px = 192): HTMLCanvasElement[] =>
  TECH.map((t, i) => {
    const c = document.createElement("canvas");
    c.width = c.height = px;
    const g = c.getContext("2d");
    if (!g) return c;

    const pad = px * 0.1;
    const size = px - pad * 2;
    const radius = px * 0.16;

    // glow
    g.shadowColor = hsla(t, 0.7);
    g.shadowBlur = px * 0.08;
    roundRect(g, pad, pad, size, size, radius);
    g.fillStyle = "rgba(9, 9, 24, 0.92)";
    g.fill();
    g.shadowBlur = 0;

    // tinted glass
    const grad = g.createLinearGradient(pad, pad, pad + size, pad + size);
    grad.addColorStop(0, hsla(t, 0.34));
    grad.addColorStop(1, hsla(t, 0.05));
    g.fillStyle = grad;
    g.fill();
    g.lineWidth = px * 0.014;
    g.strokeStyle = hsla(t, 0.85);
    g.stroke();

    // top sheen
    roundRect(g, pad + px * 0.03, pad + px * 0.03, size - px * 0.06, size * 0.32, radius * 0.8);
    const sheen = g.createLinearGradient(0, pad, 0, pad + size * 0.35);
    sheen.addColorStop(0, "rgba(255,255,255,0.12)");
    sheen.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = sheen;
    g.fill();

    g.textAlign = "center";
    g.textBaseline = "middle";

    // atomic number
    g.font = `600 ${px * 0.075}px "JetBrains Mono", monospace`;
    g.fillStyle = "rgba(255,255,255,0.45)";
    g.textAlign = "left";
    g.fillText(String(i + 1).padStart(2, "0"), pad + px * 0.06, pad + px * 0.09);
    g.textAlign = "center";

    // symbol
    g.font = `700 ${px * 0.3}px Inter, system-ui, sans-serif`;
    g.fillStyle = hsla(t, 1, 12);
    g.shadowColor = hsla(t, 0.9);
    g.shadowBlur = px * 0.05;
    g.fillText(t.sym, px / 2, px * 0.46);
    g.shadowBlur = 0;

    // name, shrunk to fit
    let fs = px * 0.085;
    g.font = `500 ${fs}px "JetBrains Mono", monospace`;
    while (g.measureText(t.name).width > size * 0.86 && fs > 6) {
      fs -= 0.5;
      g.font = `500 ${fs}px "JetBrains Mono", monospace`;
    }
    g.fillStyle = "rgba(255,255,255,0.88)";
    g.fillText(t.name, px / 2, px * 0.74);

    return c;
  });

/** Rebuilds the sprites once web fonts have loaded, so tiles use Inter / JetBrains Mono. */
export const onFontsReady = (cb: () => void) => {
  if (document.fonts?.ready) document.fonts.ready.then(cb).catch(() => undefined);
};
