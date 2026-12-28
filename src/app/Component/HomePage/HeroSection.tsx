import Link from "next/link";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";

const routes = [
  [262, 200, 345, 119],
  [463, 174, 434, 220],
  [734, 319, 661, 180],
  [853, 451, 727, 274],
  [562, 382, 544, 324],
  [329, 416, 377, 323],
];
export default function HeroSection() {
  return (
    <section className="vt-hero">
      <div className="vt-map" aria-hidden="true">
        <div className="vt-land" />
        <svg viewBox="0 0 1000 550" fill="none">
          {routes.map(([x, y, a, b], i) => (
            <g key={x}>
              <path
                d={`M486 331 Q${a} ${b} ${x} ${y}`}
                stroke="#92edac"
                opacity=".36"
                strokeWidth=".9"
              />
              <path
                className="vt-trace"
                d={`M486 331 Q${a} ${b} ${x} ${y}`}
                pathLength="100"
                stroke="#beffd1"
                strokeWidth="1.65"
                strokeLinecap="round"
                style={{ animationDelay: `-${i * 1.6}s` }}
              />
              <circle cx={x} cy={y} r="3" fill="#c1ffcc" />
              <circle cx={x} cy={y} r="7" stroke="#7bdb99" opacity=".55" />
            </g>
          ))}
          <circle
            className="vt-pulse"
            cx="486"
            cy="331"
            r="16"
            fill="#57e587"
          />
          <circle cx="486" cy="331" r="10" stroke="#7ef68b" />
          <circle cx="486" cy="331" r="5" fill="white" />
        </svg>
        <span>Enugu, Nigeria</span>
      </div>
      <div className="vt-copy">
        <h1>
          Building software
          <br />
          from <em>Africa.</em>
        </h1>
        <p>
          We build secure mobile apps, web platforms and AI tools for businesses
          in Africa and beyond.
        </p>
        <div className="vt-actions">
          <a href="#work" className="vt-button">
            Explore our work <FiArrowDown />
          </a>
          <Link href="/contact-us" className="vt-button vt-outline">
            Get in touch <FiArrowUpRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
