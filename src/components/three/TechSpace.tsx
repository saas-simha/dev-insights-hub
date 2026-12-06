import { useEffect, useRef } from "react";
import { TECH, buildTechSprites, onFontsReady } from "./tech";

const DEPTH = 14; // world units of space the tiles live in
const TILE = 0.5; // world size of a tile
const LINK = 2.4; // max world distance for a network link

interface Node {
  x: number;
  y: number;
  z: number;
  t: number; // index into TECH
  phase: number;
}

/**
 * Fixed full-page 3D background: technology tiles and stars floating in deep
 * space, linked into a network. The camera drifts forward on its own, flies
 * further in as the page scrolls and leans toward the pointer.
 */
const TechSpace = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let sprites = buildTechSprites();
    onFontsReady(() => {
      sprites = buildTechSprites();
      if (reduced) draw();
    });

    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const small = window.innerWidth < 768;
    const nodes: Node[] = Array.from({ length: small ? 28 : 54 }, (_, i) => ({
      x: rand(-6.5, 6.5),
      y: rand(-3.8, 3.8),
      z: rand(0, DEPTH),
      t: i % TECH.length,
      phase: rand(0, Math.PI * 2),
    }));
    const stars = Array.from({ length: small ? 160 : 320 }, () => ({
      x: rand(-12, 12),
      y: rand(-7, 7),
      z: rand(0, DEPTH),
    }));

    let W = 0;
    let H = 0;
    let focal = 0;
    let camZ = 0;
    let camX = 0;
    let camY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let time = 0;
    let frame = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      focal = Math.max(W, H) * 0.42;
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const cam = camZ + window.scrollY * 0.0035;

      // stars
      for (const s of stars) {
        const rz = (((s.z - cam) % DEPTH) + DEPTH) % DEPTH || DEPTH;
        const k = focal / rz;
        const x = W / 2 + (s.x - camX * 0.6) * k;
        const y = H / 2 + (s.y - camY * 0.6) * k;
        if (x < 0 || x > W || y < 0 || y > H) continue;
        const a = Math.min(1, (DEPTH - rz) / 4) * 0.7;
        ctx.fillStyle = `rgba(200, 210, 255, ${a})`;
        ctx.fillRect(x, y, Math.max(0.6, 2.2 / rz), Math.max(0.6, 2.2 / rz));
      }

      // project tiles
      const proj = nodes.map((n) => {
        const rz = (((n.z - cam) % DEPTH) + DEPTH) % DEPTH || DEPTH;
        const bob = Math.sin(time * 0.8 + n.phase) * 0.08;
        const k = focal / rz;
        const near = Math.min(1, Math.max(0, (rz - 1.4) / 2.6));
        const far = Math.min(1, (DEPTH - rz) / 5);
        return {
          n,
          rz,
          wx: n.x,
          wy: n.y + bob,
          x: W / 2 + (n.x - camX) * k,
          y: H / 2 + (n.y + bob - camY) * k,
          size: TILE * k,
          a: near * far,
        };
      });

      // network links between nearby tiles
      ctx.lineWidth = 1;
      for (let i = 0; i < proj.length; i++) {
        for (let j = i + 1; j < proj.length; j++) {
          const p = proj[i];
          const q = proj[j];
          const dx = p.wx - q.wx;
          const dy = p.wy - q.wy;
          const dz = p.rz - q.rz;
          const d2 = dx * dx + dy * dy + dz * dz;
          if (d2 > LINK * LINK) continue;
          const a = (1 - Math.sqrt(d2) / LINK) * Math.min(p.a, q.a) * 0.22;
          if (a < 0.01) continue;
          const t = TECH[p.n.t];
          ctx.strokeStyle = `hsla(${t.h}, 85%, 65%, ${a})`;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }

      // tiles, far to near
      proj.sort((p, q) => q.rz - p.rz);
      for (const p of proj) {
        if (p.a <= 0.01) continue;
        const half = p.size / 2;
        if (p.x + half < 0 || p.x - half > W || p.y + half < 0 || p.y - half > H) continue;
        ctx.globalAlpha = p.a * 0.3;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(Math.sin(time * 0.4 + p.n.phase) * 0.12);
        ctx.drawImage(sprites[p.n.t], -half, -half, p.size, p.size);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      time += 0.016;
      camZ += 0.006;
      camX += (mouseX * 0.9 - camX) * 0.03;
      camY += (mouseY * 0.5 - camY) * 0.03;
      draw();
      frame = requestAnimationFrame(loop);
    };

    const onPointer = (e: PointerEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onResize = () => {
      resize();
      if (reduced) draw();
    };

    resize();
    window.addEventListener("resize", onResize);

    if (reduced) {
      draw();
      const onScroll = () => draw();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => {
        window.removeEventListener("resize", onResize);
        window.removeEventListener("scroll", onScroll);
      };
    }

    window.addEventListener("pointermove", onPointer, { passive: true });
    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      <canvas ref={canvasRef} className="h-full w-full" />
      {/* vignette keeps the centre calm so content stays readable */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,hsl(var(--background)/0.85)_100%)]" />
    </div>
  );
};

export default TechSpace;
