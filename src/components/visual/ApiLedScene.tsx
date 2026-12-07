import { useEffect, useRef } from "react";
import { hslToken, onThemeChange } from "@/lib/themeColors";

type V3 = [number, number, number];

interface LayerDef {
  label: string;
  y: number;
  nodes: { id: string; label: string; x: number; z: number }[];
}

/** API-led connectivity: Experience → Process → System APIs → enterprise systems. */
const LAYERS: LayerDef[] = [
  {
    label: "Experience APIs",
    y: 1.3,
    nodes: [
      { id: "web", label: "Web app", x: -1.05, z: 0.05 },
      { id: "mobile", label: "Mobile", x: 0.05, z: -0.35 },
      { id: "partner", label: "Partner portal", x: 1.05, z: 0.1 },
    ],
  },
  {
    label: "Process APIs",
    y: 0,
    nodes: [
      { id: "customer", label: "Customer", x: -0.95, z: -0.15 },
      { id: "orders", label: "Orders", x: 0.15, z: 0.3 },
      { id: "cases", label: "Cases", x: 1.1, z: -0.25 },
    ],
  },
  {
    label: "System APIs",
    y: -1.3,
    nodes: [
      { id: "salesforce", label: "Salesforce", x: -1.3, z: 0.35 },
      { id: "database", label: "Database", x: -0.2, z: -0.45 },
      { id: "erp", label: "ERP", x: 0.5, z: 0.35 },
      { id: "sftp", label: "SFTP", x: 1.2, z: -0.1 },
    ],
  },
];

const EDGES: [string, string][] = [
  ["web", "customer"],
  ["web", "orders"],
  ["mobile", "customer"],
  ["mobile", "cases"],
  ["partner", "orders"],
  ["customer", "salesforce"],
  ["customer", "database"],
  ["orders", "database"],
  ["orders", "erp"],
  ["cases", "salesforce"],
  ["cases", "sftp"],
];

const PLANE_X = 1.75;
const PLANE_Z = 0.85;


const ApiLedScene = ({ className }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Colours come from the theme tokens and are refreshed when the theme changes.
    const readPalette = () => ({
      plane: hslToken("--card", 0.78),
      planeEdge: hslToken("--muted-foreground", 0.45),
      grid: hslToken("--muted-foreground", 0.12),
      label: hslToken("--muted-foreground"),
      chip: hslToken("--card"),
      chipEdge: hslToken("--primary", 0.5),
      chipText: hslToken("--heading"),
      edge: hslToken("--primary", 0.35),
      request: hslToken("--primary", 0.95),
      response: hslToken("--data", 0.85),
    });
    let pal = readPalette();

    const pos = new Map<string, V3>();
    for (const layer of LAYERS) for (const n of layer.nodes) pos.set(n.id, [n.x, layer.y, n.z]);
    const edges = EDGES.map(([a, b], i) => ({ a: pos.get(a)!, b: pos.get(b)!, phase: (i * 0.37) % 1 }));

    let W = 0;
    let H = 0;
    let yaw = -0.55;
    let pointerYaw = 0;
    let t = 0;
    let frame = 0;
    let visible = true;
    const pitch = 0.34;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      W = r.width;
      H = r.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const project = ([x, y, z]: V3) => {
      const cy = Math.cos(yaw), sy = Math.sin(yaw);
      const x1 = x * cy - z * sy;
      const z1 = x * sy + z * cy;
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      const y2 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;
      const depth = z2 + 6.5;
      const f = Math.min(W * 1.3, H * 1.6);
      return { x: W / 2 + (x1 * f) / depth, y: H / 2 - (y2 * f) / depth, d: depth };
    };

    const lerp = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];

    const drawPlane = (layer: LayerDef) => {
      const c = [
        project([-PLANE_X, layer.y, -PLANE_Z]),
        project([PLANE_X, layer.y, -PLANE_Z]),
        project([PLANE_X, layer.y, PLANE_Z]),
        project([-PLANE_X, layer.y, PLANE_Z]),
      ];
      ctx.beginPath();
      c.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
      ctx.closePath();
      ctx.fillStyle = pal.plane;
      ctx.fill();
      ctx.strokeStyle = pal.planeEdge;
      ctx.lineWidth = 1;
      ctx.stroke();

      // faint grid
      ctx.strokeStyle = pal.grid;
      for (let i = 1; i < 6; i++) {
        const x = -PLANE_X + (i * 2 * PLANE_X) / 6;
        const a = project([x, layer.y, -PLANE_Z]);
        const b = project([x, layer.y, PLANE_Z]);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // layer label beside the plane's left-most corner, so it never lands inside another layer
      const left = c.reduce((m, p) => (p.x < m.x ? p : m));
      ctx.font = "500 10px 'JetBrains Mono', ui-monospace, monospace";
      ctx.fillStyle = pal.label;
      ctx.textAlign = "left";
      ctx.textBaseline = "bottom";
      ctx.fillText(layer.label.toUpperCase(), Math.max(8, left.x), left.y - 6);
    };

    const drawNode = (label: string, p: V3) => {
      const s = project(p);
      ctx.font = "500 12px Inter, system-ui, sans-serif";
      const w = ctx.measureText(label).width + 22;
      const h = 22;
      const x = s.x - w / 2;
      const y = s.y - h / 2;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 5);
      ctx.fillStyle = pal.chip;
      ctx.fill();
      ctx.strokeStyle = pal.chipEdge;
      ctx.stroke();
      ctx.fillStyle = pal.request;
      ctx.beginPath();
      ctx.arc(x + 9, s.y, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.chipText;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(label, x + 16, s.y + 0.5);
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      // bottom layer first so upper layers sit in front
      for (let li = LAYERS.length - 1; li >= 0; li--) {
        const layer = LAYERS[li];
        drawPlane(layer);

        // connections from this layer down to the next one
        if (li < LAYERS.length - 1) {
          for (const e of edges) {
            if (e.a[1] !== layer.y) continue;
            const a = project(e.a);
            const b = project(e.b);
            ctx.strokeStyle = pal.edge;
            ctx.lineWidth = 1;
            ctx.setLineDash([3, 4]);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
            ctx.setLineDash([]);

            // request travelling down, response travelling up
            const k = (t * 0.22 + e.phase) % 1;
            const req = project(lerp(e.a, e.b, k));
            ctx.fillStyle = pal.request;
            ctx.beginPath();
            ctx.arc(req.x, req.y, 2.4, 0, Math.PI * 2);
            ctx.fill();
            const k2 = (t * 0.22 + e.phase + 0.5) % 1;
            const res = project(lerp(e.b, e.a, k2));
            ctx.fillStyle = pal.response;
            ctx.beginPath();
            ctx.arc(res.x, res.y, 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        for (const n of layer.nodes) drawNode(n.label, [n.x, layer.y, n.z]);
      }
    };

    const loop = () => {
      if (!visible) {
        frame = 0;
        return;
      }
      t += 1 / 60;
      const target = -0.55 + Math.sin(t * 0.12) * 0.22 + pointerYaw;
      yaw += (target - yaw) * 0.04;
      draw();
      frame = requestAnimationFrame(loop);
    };

    const onPointer = (e: PointerEvent) => {
      pointerYaw = ((e.clientX / window.innerWidth) * 2 - 1) * 0.12;
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw();
    });
    ro.observe(canvas);
    document.fonts?.ready.then(() => reduced && draw()).catch(() => undefined);
    const stopTheme = onThemeChange(() => {
      pal = readPalette();
      if (reduced) draw();
    });

    if (reduced) {
      t = 1.3; // a still frame with packets mid-flight
      draw();
      return () => {
        ro.disconnect();
        stopTheme();
      };
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    window.addEventListener("pointermove", onPointer, { passive: true });
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      stopTheme();
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="API-led connectivity diagram: Experience APIs for web, mobile and partner channels call Process APIs for customer, orders and cases, which call System APIs for Salesforce, a database, ERP and SFTP."
      className={className}
    />
  );
};

export default ApiLedScene;
