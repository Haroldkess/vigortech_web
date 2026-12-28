import Engineering from "./Engineering";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  FiArrowLeft,
  FiArrowUpRight,
  FiArrowRight,
  FiArrowDown,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import { Art, projects } from "@/app/Component/HomePage/Work";
import NavBar from "@/app/Component/General/NavBar";
import Footer from "@/app/Component/General/Footer";
import Walkthrough from "./Walkthrough";
import "./study.css";
type Params = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
async function project({ params }: Params) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Params) {
  const p = await project(props);
  return { title: p.name, description: p.summary };
}
export default async function CaseStudy(props: Params) {
  const p = await project(props);
  const index = projects.indexOf(p);
  const next = projects[(index + 1) % projects.length];
  const prev = projects[(index + projects.length - 1) % projects.length];
  return (
    <>
      <NavBar />
      <main className="study" data-study={p.slug}>
        <header className="study-cover">
          <Art slug={p.slug} />
          <div className="vt-wrap study-inner">
            <nav aria-label="Project navigation" className="study-nav">
              <Link href="/#work">
                <FiArrowLeft />
                Selected work
              </Link>
              <div>
                <span>
                  0{index + 1} / 0{projects.length}
                </span>
                <Link
                  aria-label={"Previous project · " + prev.name}
                  href={"/work/" + prev.slug}
                >
                  <FiChevronLeft />
                </Link>
                <Link
                  aria-label={"Next project · " + next.name}
                  href={"/work/" + next.slug}
                >
                  <FiChevronRight />
                </Link>
              </div>
            </nav>
            <div className="study-intro">
              <div className="vt-label">{p.type}</div>
              <h1>{p.name}</h1>
              <p>{p.summary}</p>
              <div className="vt-actions">
                <a
                  className="vt-button"
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit {p.name} <FiArrowUpRight />
                </a>
                <a className="study-scroll" href="#story">
                  How it works <FiArrowDown />
                </a>
              </div>
            </div>
          </div>
        </header>
        <section id="story" className="vt-wrap study-story">
          <div>
            <div className="vt-label">Inside {p.name}</div>
            <h2>{p.title}</h2>
            <p>{p.body}</p>
            <Link className="vt-next" href="/contact-us">
              Discuss a similar project <FiArrowUpRight />
            </Link>
          </div>
          <Walkthrough key={p.slug} slug={p.slug} steps={p.flow} />
        </section>
        <Engineering slug={p.slug} />
        <div className="vt-wrap">
          <Link className="study-next" href={"/work/" + next.slug}>
            <Art slug={next.slug} />
            <div>
              <div className="vt-label">Next project</div>
              <h2>
                {next.name} <FiArrowRight />
              </h2>
            </div>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
