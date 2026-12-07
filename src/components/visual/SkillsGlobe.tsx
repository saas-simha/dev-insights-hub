import { useEffect, useRef } from "react";
import { techIcons } from "@/content/techIcons";
import { hslToken, isDarkTheme, onThemeChange } from "@/lib/themeColors";

type V3 = [number, number, number];

const fibonacciSphere = (n: number): V3[] =>
  Array.from({ length: n }, (_, i) => {
    const y = 1 - ((i + 0.5) / n) * 2;
    const r = Math.sqrt(1 - y * y);
    const a = Math.PI * (3 - Math.sqrt(5)) * i;
    return [Math.cos(a) * r, y, Math.sin(a) * r];
  });

/** Great circles that give the globe its 3D structure. */
const RINGS: { tiltX: number; tiltZ: number }[] = [
  { tiltX: 0, tiltZ: 0 },
  { tiltX: Math.PI / 2, tiltZ: 0 },
  { tiltX: Math.PI / 2, tiltZ: Math.PI / 3 },
  { tiltX: Math.PI / 2, tiltZ: -Math.PI / 3 },
];

/**
 * Revolving 3D globe of the technologies I work with, drawn with real logos
 * (or brand-coloured text badges where no logo is distributed).
 * Drag to spin; idles slowly; pauses off-screen; still frame for reduced motion.
 */
const SkillsGlobe = ({ className }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const points = fibonacciSphere(techIcons.length);
    const paths = techIcons.map((t) => (t.path ? new Path2D(t.path) : null));

    const readPalette = () => ({
      ring: hslToken("--muted-foreground", 0.16),
      chip: isDarkTheme() ? "hsl(210 40% 98%)" : "hsl(0 0% 100%)",
      chipEdge: hslToken("--border"),
      shadow: isDarkTheme() ? "rgba(0,0,0,0.55)" : "rgba(15,23,42,0.14)",
      label: hslToken("--heading"),
      pill: hslToken("--card", 0.92),
    });
    let pal = readPalette();

    let W = 0;
    let H = 0;
    let rotY = 0.3;
    let rotX = -0.25;
    let velY = 0.0035;
    let velX = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let frame = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      W = r.width;
      H = r.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const rotate = ([x, y, z]: V3): V3 => {
      const cy = Math.cos(rotY), sy = Math.sin(rotY);
      const x1 = x * cy + z * sy;
      const z1 = -x * sy + z * cy;
      const cx = Math.cos(rotX), sx = Math.sin(rotX);
      return [x1, y * cx - z1 * sx, y * sx + z1 * cx];
    };

    const project = (p: V3, R: number) => {
      const [x, y, z] = rotate(p);
      const k = 3.2 / (3.2 + z);
      return { x: W / 2 + x * R * k, y: H / 2 + y * R * k, z, k };
    };

    const drawRing = (tiltX: number, tiltZ: number, R: number) => {
      ctx.beginPath();
      for (let i = 0; i <= 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        let x = Math.cos(a);
        let y = 0;
        let z = Math.sin(a);
        [y, z] = [y * Math.cos(tiltX) - z * Math.sin(tiltX), y * Math.sin(tiltX) + z * Math.cos(tiltX)];
        [x, y] = [x * Math.cos(tiltZ) - y * Math.sin(tiltZ), x * Math.sin(tiltZ) + y * Math.cos(tiltZ)];
        const p = project([x, y, z], R);
        if (i) ctx.lineTo(p.x, p.y);
        else ctx.moveTo(p.x, p.y);
      }
      ctx.stroke();
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const R = Math.min(W, H) * 0.38;

      ctx.strokeStyle = pal.ring;
      ctx.lineWidth = 1;
      for (const r of RINGS) drawRing(r.tiltX, r.tiltZ, R);

      const items = points.map((p, i) => ({ i, ...project(p, R) })).sort((a, b) => b.z - a.z);
      for (const it of items) {
        const icon = techIcons[it.i];
        const front = (1 - it.z) / 2; // 0 back … 1 front
        const radius = Math.max(10, R * 0.12 * it.k);
        ctx.globalAlpha = 0.22 + front * 0.78;

        // chip
        ctx.save();
        ctx.shadowColor = pal.shadow;
        ctx.shadowBlur = 10 * front;
        ctx.shadowOffsetY = 3 * front;
        ctx.beginPath();
        ctx.arc(it.x, it.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = pal.chip;
        ctx.fill();
        ctx.restore();
        ctx.strokeStyle = pal.chipEdge;
        ctx.lineWidth = 1;
        ctx.stroke();

        const path = paths[it.i];
        if (path) {
          const size = radius * 1.08;
          ctx.save();
          ctx.translate(it.x - size / 2, it.y - size / 2);
          ctx.scale(size / 24, size / 24);
          ctx.fillStyle = `#${icon.hex}`;
          ctx.fill(path);
          ctx.restore();
        } else {
          // brand-coloured text badge
          const words = icon.name.split(" ");
          const fs = Math.max(6, radius * (words.length > 1 ? 0.36 : 0.4));
          ctx.font = `700 ${fs}px Inter, system-ui, sans-serif`;
          ctx.fillStyle = `#${icon.hex}`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          words.forEach((w, wi) => ctx.fillText(w, it.x, it.y + (wi - (words.length - 1) / 2) * fs * 1.05));
        }
      }

      // names last, on small pills, so neighbouring chips never paint over them
      ctx.font = "500 11px Inter, system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const it of items) {
        const front = (1 - it.z) / 2;
        if (front < 0.8) continue;
        const name = techIcons[it.i].name;
        const radius = Math.max(10, R * 0.12 * it.k);
        const w = ctx.measureText(name).width + 12;
        const y = it.y + radius + 11;
        ctx.globalAlpha = Math.min(1, (front - 0.8) / 0.1);
        ctx.beginPath();
        ctx.roundRect(it.x - w / 2, y - 9, w, 18, 9);
        ctx.fillStyle = pal.pill;
        ctx.fill();
        ctx.strokeStyle = pal.chipEdge;
        ctx.stroke();
        ctx.fillStyle = pal.label;
        ctx.fillText(name, it.x, y + 0.5);
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      if (!visible) {
        frame = 0;
        return;
      }
      if (!dragging) {
        velY += (0.0035 - velY) * 0.02;
        velX *= 0.93;
        rotX += (-0.25 - rotX) * 0.01;
      }
      rotY += velY;
      rotX = Math.max(-1.2, Math.min(1.2, rotX + velX));
      draw();
      frame = requestAnimationFrame(loop);
    };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      velY = (e.clientX - lastX) * 0.006;
      velX = (e.clientY - lastY) * 0.004;
      lastX = e.clientX;
      lastY = e.clientY;
      if (reduced) {
        rotY += velY;
        rotX += velX;
        draw();
      }
    };
    const onUp = () => {
      dragging = false;
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw();
    });
    ro.observe(canvas);
    const stopTheme = onThemeChange(() => {
      pal = readPalette();
      if (reduced) draw();
    });
    document.fonts?.ready.then(() => reduced && draw()).catch(() => undefined);
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);

    let io: IntersectionObserver | undefined;
    if (reduced) {
      draw();
    } else {
      io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !frame) frame = requestAnimationFrame(loop);
      });
      io.observe(canvas);
      frame = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io?.disconnect();
      stopTheme();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={`Rotating globe of technologies I work with: ${techIcons.map((t) => t.name).join(", ")}.`}
      className={`cursor-grab touch-pan-y active:cursor-grabbing ${className ?? ""}`}
    />
  );
};

export default SkillsGlobe;
