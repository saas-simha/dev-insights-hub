import { useEffect, useRef } from "react";

type Vec3 = [number, number, number];

const POINT_COUNT = 360;
const LINK_DISTANCE = 0.34; // on a unit sphere
const RING_SEGMENTS = 120;

/** Points spread evenly over a unit sphere (Fibonacci lattice). */
const fibonacciSphere = (n: number): Vec3[] => {
  const pts: Vec3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    pts.push([Math.cos(theta) * r, y, Math.sin(theta) * r]);
  }
  return pts;
};

const buildLinks = (pts: Vec3[]): [number, number][] => {
  const links: [number, number][] = [];
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const dx = pts[i][0] - pts[j][0];
      const dy = pts[i][1] - pts[j][1];
      const dz = pts[i][2] - pts[j][2];
      if (dx * dx + dy * dy + dz * dz < LINK_DISTANCE * LINK_DISTANCE) links.push([i, j]);
    }
  }
  return links;
};

/** A tilted circle of radius r, used for the orbit rings. */
const ring = (r: number, tiltX: number, tiltZ: number): Vec3[] => {
  const out: Vec3[] = [];
  for (let i = 0; i <= RING_SEGMENTS; i++) {
    const a = (i / RING_SEGMENTS) * Math.PI * 2;
    let x = Math.cos(a) * r;
    let y = 0;
    let z = Math.sin(a) * r;
    // tilt around X
    const y1 = y * Math.cos(tiltX) - z * Math.sin(tiltX);
    const z1 = y * Math.sin(tiltX) + z * Math.cos(tiltX);
    y = y1;
    z = z1;
    // tilt around Z
    const x2 = x * Math.cos(tiltZ) - y * Math.sin(tiltZ);
    const y2 = x * Math.sin(tiltZ) + y * Math.cos(tiltZ);
    x = x2;
    y = y2;
    out.push([x, y, z]);
  }
  return out;
};

/**
 * A rotating "neural network" globe drawn on a 2D canvas with a small
 * hand-rolled 3D projection. Follows the pointer, pauses off-screen and
 * renders a single still frame when the user prefers reduced motion.
 */
const NeuralSphere = ({ className }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const points = fibonacciSphere(POINT_COUNT);
    const links = buildLinks(points);
    const rings = [ring(1.35, 1.2, 0.35), ring(1.6, 1.45, -0.5)];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let rotY = 0.6;
    let rotX = -0.25;
    let targetX = 0;
    let targetY = 0;
    let t = 0;
    let frame = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const project = (p: Vec3, radius: number) => {
      const cy = Math.cos(rotY), sy = Math.sin(rotY);
      const cx = Math.cos(rotX), sx = Math.sin(rotX);
      const x1 = p[0] * cy + p[2] * sy;
      const z1 = -p[0] * sy + p[2] * cy;
      const y2 = p[1] * cx - z1 * sx;
      const z2 = p[1] * sx + z1 * cx;
      const fov = 3.2;
      const scale = fov / (fov + z2);
      return {
        x: width / 2 + x1 * radius * scale,
        y: height / 2 + y2 * radius * scale,
        z: z2, // -1 (front) .. 1 (back)
        s: scale,
      };
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const radius = Math.min(width, height) * 0.3;

      // Core glow
      const glow = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, radius * 1.4);
      glow.addColorStop(0, "hsla(262, 90%, 65%, 0.28)");
      glow.addColorStop(0.5, "hsla(190, 90%, 55%, 0.08)");
      glow.addColorStop(1, "hsla(190, 90%, 55%, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const proj = points.map((p) => project(p, radius));

      // Links
      ctx.lineWidth = 0.6;
      for (const [a, b] of links) {
        const pa = proj[a];
        const pb = proj[b];
        const depth = 1 - (pa.z + pb.z + 2) / 4; // 1 = front
        ctx.strokeStyle = `hsla(${200 + depth * 60}, 90%, 65%, ${0.04 + depth * 0.22})`;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      }

      // Nodes, with a travelling "signal" pulse
      for (let i = 0; i < proj.length; i++) {
        const p = proj[i];
        const depth = 1 - (p.z + 1) / 2;
        const pulse = Math.max(0, Math.sin(t * 1.6 + points[i][1] * 6));
        const hue = 190 + (points[i][1] + 1) * 45;
        ctx.fillStyle = `hsla(${hue}, 95%, ${60 + pulse * 20}%, ${0.25 + depth * 0.75})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, (0.7 + depth * 1.6 + pulse * depth) * p.s, 0, Math.PI * 2);
        ctx.fill();
      }

      // Orbit rings + satellites
      rings.forEach((r, ri) => {
        ctx.lineWidth = 1;
        for (let i = 0; i < r.length - 1; i++) {
          const a = project(r[i], radius);
          const b = project(r[i + 1], radius);
          const depth = 1 - (a.z + 1) / 2;
          ctx.strokeStyle = ri === 0
            ? `hsla(190, 95%, 60%, ${0.08 + depth * 0.35})`
            : `hsla(300, 85%, 65%, ${0.06 + depth * 0.3})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        const idx = Math.floor(((t * (ri === 0 ? 0.12 : -0.09)) % 1 + 1) % 1 * RING_SEGMENTS);
        const sat = project(r[idx], radius);
        ctx.shadowBlur = 16;
        ctx.shadowColor = ri === 0 ? "hsl(190, 95%, 60%)" : "hsl(300, 85%, 65%)";
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(sat.x, sat.y, 2.6 * sat.s, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });
    };

    const loop = () => {
      if (!visible) {
        frame = 0;
        return;
      }
      t += 0.016;
      rotY += 0.0028 + (targetX - 0) * 0.0006;
      rotX += (-0.25 + targetY * 0.35 - rotX) * 0.04;
      draw();
      frame = requestAnimationFrame(loop);
    };

    const onPointer = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth) * 2 - 1;
      targetY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw();
    });
    ro.observe(canvas);

    if (reduced) {
      draw();
      return () => ro.disconnect();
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
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
};

export default NeuralSphere;
