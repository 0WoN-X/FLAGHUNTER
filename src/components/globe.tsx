"use client";

import { useEffect, useRef } from "react";

type Vec = { x: number; y: number; z: number };

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const DOT_COUNT = 650;
const TILT = 0.38;

const toVec = (lat: number, lon: number): Vec => {
  const la = (lat * Math.PI) / 180;
  const lo = (lon * Math.PI) / 180;
  return {
    x: Math.cos(la) * Math.sin(lo),
    y: -Math.sin(la),
    z: Math.cos(la) * Math.cos(lo),
  };
};

// Points spread evenly over a sphere
const dots: Vec[] = Array.from({ length: DOT_COUNT }, (_, i) => {
  const y = 1 - (i / (DOT_COUNT - 1)) * 2;
  const r = Math.sqrt(1 - y * y);
  const theta = GOLDEN_ANGLE * i;
  return { x: Math.cos(theta) * r, y, z: Math.sin(theta) * r };
});

// Decorative network nodes (not real server locations)
const nodes: Vec[] = [
  toVec(36, 3),
  toVec(40, -74),
  toVec(-23, -46),
  toVec(51, 10),
  toVec(30, 78),
  toVec(35, 139),
  toVec(-33, 151),
  toVec(1, 18),
];

const links: [number, number][] = [
  [0, 1],
  [1, 2],
  [0, 4],
  [3, 5],
  [4, 6],
  [7, 0],
  [2, 7],
];

const rotate = (v: Vec, angle: number): Vec => {
  const x1 = v.x * Math.cos(angle) + v.z * Math.sin(angle);
  const z1 = -v.x * Math.sin(angle) + v.z * Math.cos(angle);
  return {
    x: x1,
    y: v.y * Math.cos(TILT) - z1 * Math.sin(TILT),
    z: v.y * Math.sin(TILT) + z1 * Math.cos(TILT),
  };
};

const arcPoint = (a: Vec, b: Vec, t: number): Vec => {
  const dot = Math.min(1, Math.max(-1, a.x * b.x + a.y * b.y + a.z * b.z));
  const omega = Math.acos(dot);
  const sin = Math.sin(omega) || 1;
  const wa = Math.sin((1 - t) * omega) / sin;
  const wb = Math.sin(t * omega) / sin;
  const lift = 1 + 0.2 * Math.sin(Math.PI * t);
  return {
    x: (a.x * wa + b.x * wb) * lift,
    y: (a.y * wa + b.y * wb) * lift,
    z: (a.z * wa + b.z * wb) * lift,
  };
};

export default function Globe({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let size = 0;
    let frame = 0;

    const draw = (time: number) => {
      const cx = size / 2;
      const cy = size / 2;
      const R = size * 0.37;
      const angle = reduceMotion ? 0.6 : time * 0.0002;

      ctx.clearRect(0, 0, size, size);

      // Atmosphere glow
      const glow = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.3);
      glow.addColorStop(0, "rgba(34, 211, 238, 0.22)");
      glow.addColorStop(1, "rgba(34, 211, 238, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.3, 0, Math.PI * 2);
      ctx.fill();

      // Sphere body
      const body = ctx.createRadialGradient(
        cx - R * 0.3,
        cy - R * 0.3,
        R * 0.1,
        cx,
        cy,
        R,
      );
      body.addColorStop(0, "rgba(59, 130, 246, 0.16)");
      body.addColorStop(1, "rgba(8, 13, 26, 0.55)");
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(34, 211, 238, 0.35)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Surface dots
      for (const dot of dots) {
        const p = rotate(dot, angle);
        const depth = (p.z + 1) / 2;
        ctx.beginPath();
        ctx.arc(cx + p.x * R, cy + p.y * R, 0.7 + depth * 1.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(34, 211, 238, ${0.08 + 0.75 * depth ** 1.6})`;
        ctx.fill();
      }

      // Arcs and moving data packets
      links.forEach(([from, to], index) => {
        const a = nodes[from];
        const b = nodes[to];
        const steps = 28;
        let previous: Vec | null = null;

        for (let s = 0; s <= steps; s++) {
          const p = rotate(arcPoint(a, b, s / steps), angle);
          if (previous && p.z > 0 && previous.z > 0) {
            ctx.beginPath();
            ctx.moveTo(cx + previous.x * R, cy + previous.y * R);
            ctx.lineTo(cx + p.x * R, cy + p.y * R);
            ctx.strokeStyle = "rgba(96, 165, 250, 0.55)";
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
          previous = p;
        }

        const t = ((time * 0.0003 + index * 0.37) % 1 + 1) % 1;
        const packet = rotate(arcPoint(a, b, t), angle);
        if (packet.z > 0) {
          ctx.beginPath();
          ctx.arc(cx + packet.x * R, cy + packet.y * R, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = "#ffffff";
          ctx.fill();
        }
      });

      // Nodes
      nodes.forEach((node, i) => {
        const p = rotate(node, angle);
        if (p.z <= 0) return;
        const pulse = 3 + Math.sin(time / 400 + i) * 1.2;
        const x = cx + p.x * R;
        const y = cy + p.y * R;

        ctx.beginPath();
        ctx.arc(x, y, pulse + 5, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(34, 211, 238, 0.18)";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x, y, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = "#22d3ee";
        ctx.fill();
      });
    };

    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (reduceMotion) {
        draw(0);
      } else {
        frame = requestAnimationFrame(loop);
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      start();
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(frame);
      } else {
        start();
      }
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Rotating globe with connected network nodes"
      className={`aspect-square w-full ${className}`}
    />
  );
}
