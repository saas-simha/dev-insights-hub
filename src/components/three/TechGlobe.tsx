import { useEffect, useRef } from "react";
import { TECH, buildTechSprites, onFontsReady } from "./tech";

type Vec3 = [number, number, number];

const fibonacciSphere = (n: number): Vec3[] => {
  const pts: Vec3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - ((i + 0.5) / n) * 2;
    const r = Math.sqrt(1 - y * y);
    pts.push([Math.cos(golden * i) * r, y, Math.sin(golden * i) * r]);
  }
  return pts;
};

const MESH_POINTS = 220;
const MESH_LINK = 0.3;

/**
 * Hero centrepiece: every technology as a tile on a rotating 3D globe, over a
 * faint neural mesh. Drag to spin (with inertia); otherwise it turns slowly
 * and leans toward the pointer.
 */
const TechGlobe = ({ className }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let sprites = buildTechSprites(220);
    onFontsReady(() => {
      sprites = buildTechSprites(220);
      if (reduced) draw();
    });

    const tiles = fibonacciSphere(TECH.length);
    const mesh = fibonacciSphere(MESH_POINTS);
    const links: [number, number][] = [];
    for (let i = 0; i < mesh.length; i++)
      for (let j = i + 1; j < mesh.length; j++) {
        const dx = mesh[i][0] - mesh[j][0];
        const dy = mesh[i][1] - mesh[j][1];
        const dz = mesh[i][2] - mesh[j][2];
        if (dx * dx + dy * dy + dz * dz < MESH_LINK * MESH_LINK) links.push([i, j]);
      }

    let W = 0;
    let H = 0;
    let rotY = 0.4;
    let rotX = -0.2;
    let velY = 0.004;
    let velX = 0;
    let tiltTarget = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let time = 0;
    let frame = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const project = (p: Vec3, R: number, scale = 1) => {
      const cy = Math.cos(rotY), sy = Math.sin(rotY);
      const cx = Math.cos(rotX), sx = Math.sin(rotX);
      const x1 = p[0] * cy + p[2] * sy;
      const z1 = -p[0] * sy + p[2] * cy;
      const y2 = p[1] * cx - z1 * sx;
      const z2 = (p[1] * sx + z1 * cx) * scale;
      const k = 3 / (3 + z2);
      return { x: W / 2 + x1 * scale * R * k, y: H / 2 + y2 * scale * R * k, z: z2 / scale, k };
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const R = Math.min(W, H) * 0.36;

      // core glow
      const glow = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, R * 1.3);
      glow.addColorStop(0, "hsla(262, 90%, 62%, 0.30)");
      glow.addColorStop(0.55, "hsla(190, 90%, 55%, 0.08)");
      glow.addColorStop(1, "hsla(190, 90%, 55%, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // neural mesh, slightly inside the tile shell
      const mp = mesh.map((p) => project(p, R, 0.82));
      ctx.lineWidth = 0.6;
      for (const [a, b] of links) {
        const depth = 1 - (mp[a].z + mp[b].z + 2) / 4;
        ctx.strokeStyle = `hsla(${210 + depth * 60}, 90%, 65%, ${0.03 + depth * 0.16})`;
        ctx.beginPath();
        ctx.moveTo(mp[a].x, mp[a].y);
        ctx.lineTo(mp[b].x, mp[b].y);
        ctx.stroke();
      }
      for (let i = 0; i < mp.length; i++) {
        const depth = 1 - (mp[i].z + 1) / 2;
        const pulse = Math.max(0, Math.sin(time * 1.5 + mesh[i][1] * 6));
        ctx.fillStyle = `hsla(${200 + (mesh[i][1] + 1) * 45}, 95%, ${60 + pulse * 20}%, ${0.15 + depth * 0.6})`;
        ctx.beginPath();
        ctx.arc(mp[i].x, mp[i].y, 0.6 + depth * 1.3, 0, Math.PI * 2);
        ctx.fill();
      }

      // equator rings
      for (let r = 0; r < 2; r++) {
        ctx.beginPath();
        for (let i = 0; i <= 96; i++) {
          const a = (i / 96) * Math.PI * 2;
          const tilt = r === 0 ? 0.35 : -0.6;
          const p: Vec3 = [Math.cos(a) * 1.25, Math.sin(a) * 1.25 * Math.sin(tilt), Math.sin(a) * 1.25 * Math.cos(tilt)];
          const q = project(p, R);
          if (i === 0) ctx.moveTo(q.x, q.y);
          else ctx.lineTo(q.x, q.y);
        }
        ctx.strokeStyle = r === 0 ? "hsla(190, 95%, 60%, 0.22)" : "hsla(300, 85%, 65%, 0.18)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // technology tiles, back to front
      const tp = tiles.map((p, i) => ({ i, ...project(p, R) })).sort((a, b) => b.z - a.z);
      for (const p of tp) {
        const front = 1 - (p.z + 1) / 2; // 0 back .. 1 front
        const size = R * 0.34 * p.k;
        ctx.globalAlpha = 0.25 + front * 0.75;
        ctx.drawImage(sprites[p.i], p.x - size / 2, p.y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      if (!visible) {
        frame = 0;
        return;
      }
      time += 0.016;
      if (!dragging) {
        velY += (0.004 - velY) * 0.02; // ease back to idle spin
        velX *= 0.94;
        rotX += (tiltTarget - rotX) * 0.03;
      }
      rotY += velY;
      rotX = Math.max(-1.1, Math.min(1.1, rotX + velX));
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
      if (dragging) {
        velY = (e.clientX - lastX) * 0.006;
        velX = (e.clientY - lastY) * 0.004;
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };
    const onUp = () => {
      dragging = false;
    };
    const onWindowPointer = (e: PointerEvent) => {
      tiltTarget = -0.2 + ((e.clientY / window.innerHeight) * 2 - 1) * 0.3;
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
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    window.addEventListener("pointermove", onWindowPointer, { passive: true });
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      window.removeEventListener("pointermove", onWindowPointer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={`3D globe of technologies: ${TECH.map((t) => t.name).join(", ")}`}
      className={`cursor-grab active:cursor-grabbing touch-pan-y ${className ?? ""}`}
    />
  );
};

export default TechGlobe;
