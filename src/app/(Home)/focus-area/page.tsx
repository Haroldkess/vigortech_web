import Interior, { Jump } from "@/app/Component/General/Interior";
import { Art } from "@/app/Component/HomePage/Work";
import Image from "next/image";
export const metadata = {
  title: "Our focus areas",
  description:
    "Explore VigorTech’s engineering, education, finance and mobile security work through four practical examples.",
};
const areas = [
  [
    "tech",
    "Technology",
    "Designing for live conversations",
    "A reader on Nervus can respond to an opinion, enter a live Banter room or ask Aware for context. Each handoff needs to keep the original discussion in view.",
    "Mobile and web apps · Cloud APIs · AI assistants",
    "/work/nervus",
    "Explore Nervus",
    "nervus",
  ],
  [
    "education",
    "Education",
    "Learn through practical projects",
    "Build a prototype with AI agents, protect a mobile app or evaluate a trading idea using historical data. All three Institute courses are free.",
    "Practical projects · Mentorship",
    "/institute",
    "Explore the Institute",
    "",
  ],
  [
    "finance",
    "Finance",
    "Making trading rules visible",
    "Hexarlabs is our in-house product. A trader can describe a strategy, capture exceptions and compare an AI analyst’s decisions with examples before trusting the output.",
    "Rule building · Scenario testing · Decision history",
    "/work/hexarlabs",
    "Explore Hexarlabs",
    "hexarlabs",
  ],
  [
    "security",
    "Mobile security",
    "Protecting sensitive screens",
    "A biometric prompt can return after an app has left the foreground. Our open-source Flutter kit lets teams test that situation with a simulated invoice. Our reviews also cover API access, device checks and release controls.",
    "Authentication · App hardening · Secure storage",
    "/#open-source",
    "Try the security kit",
    "",
  ],
];
export default function Focus() {
  return (
    <Interior
      label="Our focus"
      title="Four areas of work"
      description="Explore a product or a real engineering question behind each area."
      action={
        <nav className="inner-links">
          {areas.map(([id, name]) => (
            <a key={id} href={"#" + id}>
              {name}
            </a>
          ))}
        </nav>
      }
    >
      {areas.map(([id, name, title, body, stack, href, cta, slug], i) => (
        <section id={id} className="inner-row focus-row" key={id}>
          <div>
            <div className="vt-label">
              0{i + 1} / {name}
            </div>
            <h2>{title}</h2>
            <p>{body}</p>
            <small>{stack}</small>
            <Jump href={href}>{cta}</Jump>
          </div>
          {slug ? (
            <Art slug={slug} />
          ) : id === "education" ? (
            <Image
              src="/optimized/mission.webp"
              width={596}
              height={596}
              alt="Flutter and Dart"
            />
          ) : (
            <div className="vt-code">
              <span>Flutter Mobile Security Kit</span>
              <pre>
                SessionGate(
                {
                  "\n  session: kit.session,\n  locked: buildUnlock,\n  content: buildInvoice,\n)"
                }
              </pre>
            </div>
          )}
        </section>
      ))}
    </Interior>
  );
}
