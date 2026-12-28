import Image from "next/image";
import Interior, { Jump } from "@/app/Component/General/Interior";
export const metadata = {
  title: "About VigorTech",
  description:
    "Meet the VigorTech team in Enugu and explore our path from mobile engineering to education and open source.",
};
const people = [
  ["ceo", "Harold Osuji", "Founder"],
  ["cto", "Onomuefor Nelson", "CTO"],
  ["cole", "Coleman Osuji", "Product designer"],
  ["QA", "Boi Uche", "QA engineer"],
  ["VA", "Agu Precious", "Virtual assistant"],
];
export default function About() {
  return (
    <Interior
      label="About VigorTech  /  Enugu, Nigeria"
      title="The people behind the products"
      description="We build software for clients, develop our own products and teach the next generation of engineers through VigorTech Institute."
      action={<Jump href="#team">Meet the team</Jump>}
      art={
        <Image
          src="/optimized/mission.webp"
          alt=""
          width={518}
          height={487}
          priority
        />
      }
    >
      <section className="inner-row">
        <div>
          <div className="vt-label">From our founder</div>
          <h2>How we got here</h2>
          <p>
            I started building software in 2018. Today I run VigorTech, where I
            work with designers and engineers to take products from an early
            idea through release.
          </p>
          <strong>Harold Osuji</strong>
        </div>
        <ol className="milestones">
          {[
            ["2018", "Harold begins working professionally with Flutter."],
            [
              "2020",
              "Hexarlabs starts as a personal project. It now lives inside VigorTech as our in-house trading technology product.",
            ],
            [
              "Today",
              "Our work spans client applications, developer mentorship and open-source tools such as Flutter Mobile Security Kit.",
            ],
          ].map(([date, text]) => (
            <li key={date}>
              <strong>{date}</strong>
              {text}
            </li>
          ))}
        </ol>
      </section>
      <section className="inner-section" id="team">
        <div className="vt-label">Our team</div>
        <h2>Meet the team</h2>
        <div className="portraits">
          {people.map(([file, name, role]) => (
            <figure key={file}>
              <Image
                unoptimized
                src={"/optimized/" + file + ".webp"}
                alt=""
                width={480}
                height={607}
              />
              <figcaption>
                {name}
                <small>{role}</small>
              </figcaption>
            </figure>
          ))}
        </div>
        <Jump href="/career">Working at VigorTech</Jump>
      </section>
      <section className="inner-row">
        <h2>What we want to leave behind</h2>
        <div>
          <p>
            A client should be able to understand how their product works, test
            changes and ship the next version. We bring the same approach to
            teaching, where learners build projects they can explain and
            maintain.
          </p>
          <Jump href="/#work">Explore our work</Jump>
        </div>
      </section>
    </Interior>
  );
}
