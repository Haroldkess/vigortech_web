"use client";
import { useEffect, useRef, useState } from "react";
import { FiLayers, FiUsers, FiSmile, FiGitMerge } from "react-icons/fi";
const figures = [
  ["Projects", 5, "+", FiLayers],
  ["Learners trained", 200, "+", FiUsers],
  ["Satisfaction", 99.9, "%", FiSmile],
  ["Integrations", 10, "+", FiGitMerge],
] as const;
export default function OurStat() {
  const section = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(1);
  useEffect(() => {
    const target = section.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (!target || reduced.matches || !window.IntersectionObserver) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        function tick(now: number) {
          const t = reduced.matches
            ? 1
            : Math.min(1, Math.max(0, (now - start) / 1450));
          setProgress(1 - (1 - t) ** 3);
          if (t < 1) frame = requestAnimationFrame(tick);
        }
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.24 },
    );
    observer.observe(target);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <section ref={section} id="impact" className="vt-wrap vt-block vt-impact">
      <h2 className="vt-label">Our track record</h2>
      <dl>
        {figures.map(([label, value, suffix, Icon]) => (
          <div key={label}>
            <dt>
              <Icon aria-hidden />
              {label}
            </dt>
            <dd>
              <span className="sr-only">
                {value}
                {suffix}
              </span>
              <span aria-hidden>
                {(value * progress).toFixed(suffix === "%" ? 1 : 0)}
                {suffix}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
