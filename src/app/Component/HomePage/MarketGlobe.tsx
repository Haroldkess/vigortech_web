"use client";
import { useEffect, useRef } from "react";

// Fibonacci sampling keeps points evenly distributed near the poles.
const dots = Array.from({ length: 164 }, (_, i) => {
  const y = 1 - (i + 0.5) / 82,
    angle = i * 2.39996323,
    r = Math.sqrt(1 - y * y);
  return [r * Math.cos(angle), y, r * Math.sin(angle)];
});
const lines = dots.flatMap(([x, y, z], i) =>
  dots.flatMap(([a, b, c], j) =>
    j > i && Math.hypot(x - a, y - b, z - c) < 0.324 ? [[i, j]] : [],
  ),
);
export default function MarketGlobe() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current!,
      ctx = el.getContext("2d");
    if (!ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      visible = false,
      rotation = 0,
      target = 0,
      last = 0;
    function draw(now: number) {
      const c = ctx!;
      if (now - last < 32 && !reduced.matches) {
        frame = requestAnimationFrame(draw);
        return;
      }
      last = now;
      rotation += (target - rotation) * 0.08;
      const ang = reduced.matches ? 0.4 : now * 0.00012 + rotation;
      const s = Math.sin(ang),
        co = Math.cos(ang);
      const points = dots.map(([x, y, z]) => [
        x * co - z * s,
        y,
        x * s + z * co,
      ]);
      c.clearRect(0, 0, 960, 640);
      c.save();
      c.translate(480, 320);
      c.rotate(-0.26);
      const r = 224;
      for (const [i, j] of lines) {
        const [x, y, z] = points[i],
          [a, b, h] = points[j];
        c.beginPath();
        c.moveTo(x * r, y * r);
        c.lineTo(a * r, b * r);
        c.strokeStyle =
          "rgba(179,232,161," + (0.04 + (0.34 * Math.max(0, z + h)) / 2) + ")";
        c.lineWidth = 1.3;
        c.stroke();
      }
      for (const [x, y, z] of points) {
        if (z < 0) continue;
        c.beginPath();
        c.arc(x * r, y * r, 1 + z * 1.7, 0, Math.PI * 2);
        c.shadowBlur = 14;
        c.shadowColor = "#ccff90";
        c.fillStyle = "#e5ffba";
        c.fill();
      }
      for (let i = 0; i < 2; i++) {
        c.rotate(i * 0.72);
        c.beginPath();
        c.ellipse(0, 0, 360, 87, 0, 0, Math.PI * 2);
        c.strokeStyle = "#ecf9ba72";
        c.lineWidth = 1.6;
        c.stroke();
        const a = ang * 3 + i * 2;
        c.beginPath();
        c.arc(Math.cos(a) * 360, Math.sin(a) * 87, 6, 0, Math.PI * 2);
        c.shadowColor = "#fcde82";
        c.shadowBlur = 20;
        c.fillStyle = "#fff5c3";
        c.fill();
      }
      c.restore();
      if (visible && !reduced.matches) frame = requestAnimationFrame(draw);
    }
    function refresh() {
      cancelAnimationFrame(frame);
      if (visible) draw(performance.now());
    }
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    watch.observe(el);
    reduced.addEventListener("change", refresh);
    const move = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      target = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    };
    el.addEventListener("pointermove", move);
    return () => {
      watch.disconnect();
      cancelAnimationFrame(frame);
      reduced.removeEventListener("change", refresh);
      el.removeEventListener("pointermove", move);
    };
  }, []);
  return <canvas aria-hidden="true" ref={canvas} width="960" height="640" />;
}
