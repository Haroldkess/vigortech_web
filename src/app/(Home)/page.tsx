import Practice from "../Component/HomePage/Practice";
import AboutUs from "../Component/HomePage/AboutUs";
import OurStat from "../Component/HomePage/OurStat";
import Testimonials from "../Component/HomePage/Testimonials";
import NewsLetter from "../Component/HomePage/NewsLetter";
import Link from "next/link";
import { FiArrowUpRight, FiPlus } from "react-icons/fi";
import HeroSection from "../Component/HomePage/HeroSection";
import Work from "../Component/HomePage/Work";
import NavBar from "../Component/General/NavBar";
import Footer from "../Component/General/Footer";
const services = [
  [
    "Mobile engineering",
    "We build cross-platform iOS and Android apps with Flutter, from offline workflows and payments to app store releases.",
  ],
  [
    "Web development",
    "We design storefronts, dashboards and customer portals, and connect them to the APIs and services your business runs on.",
  ],
  [
    "AI systems",
    "We build assistants that work with your product data, explain their decisions and ask for approval before taking sensitive actions.",
  ],
  [
    "AI product development teams",
    "We set up coordinated agents for product management, design, engineering and QA. Your team reviews the work at agreed checkpoints before release.",
  ],
  [
    "Mobile security",
    "We review authentication, storage, API access and release controls. We prioritise fixes and show your team how to verify them.",
  ],
];
export default function Home() {
  return (
    <>
      <NavBar />
      <main className="vt-home">
        <HeroSection />
        <Work />
        <OurStat />
        <AboutUs />
        <section id="services" className="vt-wrap vt-block vt-split">
          <div>
            <div className="vt-label">Services</div>
            <h2>
              What we do<span>.</span>
            </h2>
            <Link className="vt-next" href="/contact-us">
              Discuss your project <FiArrowUpRight />
            </Link>
          </div>
          <div>
            {services.map(([name, copy]) => (
              <details key={name}>
                <summary>
                  {name}
                  <FiPlus />
                </summary>
                <p>{copy}</p>
              </details>
            ))}
          </div>
        </section>
        <Testimonials />
        <section className="vt-wrap vt-block vt-split" id="open-source">
          <div>
            <div className="vt-label">Open source · Android &amp; iOS</div>
            <h2>
              Flutter Mobile
              <br />
              Security Kit<span>.</span>
            </h2>
            <p>
              What if a biometric check succeeds after someone leaves the app?
              Our Flutter package keeps the screen locked. Try it with a
              simulated invoice.
            </p>
            <div className="vt-actions">
              <a
                className="vt-button"
                href="https://portfolio-ef18c.web.app/security-kit/"
              >
                Try the demo <FiArrowUpRight />
              </a>
              <a
                className="vt-next"
                href="https://pub.dev/packages/flutter_mobile_security_kit"
              >
                View beta on pub.dev <FiArrowUpRight />
              </a>
            </div>
          </div>
          <div className="vt-code">
            <span>flutter_mobile_security_kit</span>
            <pre>
              <code>
                <b>SessionGate</b>(
                {
                  "\n  session: kit.session,\n  locked: buildUnlock,\n  content: buildInvoice,\n)"
                }
              </code>
            </pre>
            <a
              className="vt-next"
              href="https://github.com/Haroldkess/flutter_mobile_security_kit"
            >
              Source by Harold Osuji <FiArrowUpRight />
            </a>
          </div>
        </section>
        <section className="vt-wrap vt-block vt-heading vt-learn">
          <div>
            <div className="vt-label">VigorTech Institute</div>
            <h2>
              Learn with us<span>.</span>
            </h2>
            <p>
              Explore free courses in AI agent teams, mobile security and
              responsible AI for trading.
            </p>
          </div>
          <Link className="vt-button vt-outline" href="/institute">
            Explore the Institute <FiArrowUpRight />
          </Link>
        </section>
        <Practice />
        <NewsLetter />
      </main>
      <Footer />
    </>
  );
}
