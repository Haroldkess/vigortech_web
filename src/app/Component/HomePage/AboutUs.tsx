import FocusArt from "./FocusArt";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
const areas = [
  [
    "tech",
    "Technology",
    "We build software for everyday tasks, from booking a salon appointment to joining a live debate.",
  ],
  [
    "education",
    "Education",
    "Our free courses cover building products with AI agents, mobile security and responsible AI for trading.",
  ],
  [
    "finance",
    "Finance",
    "With Hexarlabs, traders can test their rules against examples and see why an AI analyst reached a decision.",
  ],
  [
    "security",
    "Mobile security",
    "We review how apps protect accounts, handle sensitive data and respond when a device or session changes.",
  ],
];
export default function AboutUs() {
  return (
    <section id="focus" className="vt-wrap vt-block">
      <div className="vt-label">About VigorTech</div>
      <div className="vt-heading">
        <h2>
          Our focus areas<span>.</span>
        </h2>
        <Link className="vt-next" href="/about-us#team">
          Meet the team <FiArrowUpRight />
        </Link>
      </div>
      <div className="vt-projects vt-areas">
        {areas.map(([id, title, text]) => (
          <Link key={id} href={"/focus-area#" + id}>
            <FocusArt id={id} />
            <h3>
              {title}
              <FiArrowUpRight />
            </h3>
            <p>{text}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
