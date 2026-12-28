import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import MarketGlobe from "./MarketGlobe";

export const projects = [
  {
    slug: "hexarlabs",
    name: "Hexarlabs",
    type: "Trading technology",
    url: "https://hexarlabs.com/",
    summary: "Turn a trading strategy into a private AI analyst.",
    title: "How do you check that an AI analyst follows your rules?",
    body: "A trader may have a clear reason to skip a trade even when a market signal looks promising. My Clone lets them record those exceptions alongside the rules they use to make decisions.",
    flow: [
      [
        "Define the rules",
        "Use a guided builder or connect conditions visually, including the situations where no trade should be made.",
      ],
      [
        "Test the decisions",
        "Compare the analyst’s decisions with examples labelled by the trader. A mismatch is a reason to review the rule.",
      ],
      [
        "Trace the evidence",
        "Inspect which conditions and market observations led to a result.",
      ],
    ],
  },
  {
    slug: "nervus",
    name: "Nervus",
    type: "Social platform",
    url: "https://getnervus.com/",
    summary: "A place to share an opinion and hear the other side.",
    title: "How do you bring people into a conversation already in progress?",
    body: "On Nervus, a post invites a response. People can take a side, hear a live debate or ask Aware for context before joining in.",
    flow: [
      [
        "Take a position",
        "A creator opens a discussion. Readers choose a side and see how opinion is divided.",
      ],
      [
        "Talk it through",
        "Live voice rooms give people a way to explain the thinking behind their vote.",
      ],
      [
        "Catch up with Aware",
        "The in-app AI assistant helps explain a post and suggests questions to ask next.",
      ],
    ],
  },
  {
    slug: "the-shop-by-udy",
    name: "The Shop by Udy",
    type: "E-commerce",
    url: "https://theshopbyudy.com/",
    summary: "A digital storefront for luxury hair and salon services.",
    title: "How do you choose a texture you can’t touch?",
    body: "The Shop by Udy brings a Lagos hair brand online. The shopping experience starts with texture and photography, then gives customers a choice between shopping independently and asking for advice.",
    flow: [
      [
        "Explore textures",
        "Campaign photography and collections make it easier to compare styles before choosing a product.",
      ],
      [
        "Shop in a familiar currency",
        "Customers can switch the displayed prices between naira, dollars, pounds and euros.",
      ],
      [
        "Move from shop to salon",
        "The salon and WhatsApp concierge are accessible from the storefront for customers who want personal guidance.",
      ],
    ],
  },
];
export function Art({ slug }: { slug: string }) {
  return (
    <div className={"vt-art " + slug} aria-hidden="true">
      {slug === "hexarlabs" ? (
        <MarketGlobe />
      ) : slug === "nervus" ? (
        <>
          <div className="vt-voice">
            {Array.from({ length: 55 }, (_, i) => (
              <i
                key={i}
                style={{
                  height:
                    12 +
                    72 *
                      Math.pow(Math.sin(i * 1.7), 2) *
                      Math.pow(Math.sin(i * 0.29), 2) +
                    "%",
                  animationDelay: -i * 0.17 + "s",
                }}
              />
            ))}
          </div>
          <div className="vt-room">
            <div className="vt-live">
              Banter Space <span>● LIVE</span>
            </div>
            {["speakers", "room-actions"].map((part) => (
              <div key={part} className={"vt-" + part}>
                <Image
                  src="/work/banter-dark.jpg"
                  alt=""
                  width={900}
                  height={1870}
                  sizes="(max-width:760px) 60vw, 420px"
                />
              </div>
            ))}
          </div>
        </>
      ) : (
        <Image
          src="/optimized/udy.webp"
          alt=""
          fill
          sizes="(max-width:700px) 100vw, (max-width:1200px) 55vw, 700px"
          quality={75}
        />
      )}
    </div>
  );
}
export default function Work() {
  return (
    <section id="work" className="vt-wrap vt-block">
      <div className="vt-heading">
        <h2>
          Selected work<span>.</span>
        </h2>
        <span>Products &amp; client projects</span>
      </div>
      <div className="vt-projects">
        {projects.map((p) => (
          <Link href={"/work/" + p.slug} key={p.slug} className="vt-project">
            <Art slug={p.slug} />
            <div className="vt-row">
              <h3>{p.name}</h3>
              <FiArrowUpRight />
            </div>
            <span>{p.type}</span>
            <p>{p.summary}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
