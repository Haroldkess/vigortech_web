import { FiArrowUpRight } from "react-icons/fi";
import ContactForm from "@/app/Component/ContactUsPage/Form";
import Footer from "@/app/Component/General/Footer";
import NavBar from "@/app/Component/General/NavBar";
import { inbox } from "@/app/contact";
import Link from "next/link";
export const metadata = {
  title: "Contact VigorTech",
  description:
    "Discuss a project, request a consultation or contact VigorTech Institute.",
};
export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string; course?: string }>;
}) {
  const { topic, course } = await searchParams;
  return (
    <>
      <NavBar />
      <main className="vt-wrap vt-case vt-split vt-contact">
        <div>
          <div className="vt-label">Contact VigorTech</div>
          <h1>
            Talk to us<span>.</span>
          </h1>
          <p>
            Tell us what you’re working on, ask about a course or introduce
            yourself to the team. Please leave passwords, keys and private
            customer data out of your message.
          </p>
          <a className="vt-next" href={"mailto:" + inbox}>
            {inbox} <FiArrowUpRight aria-hidden="true" />
          </a>
          <p>
            <Link className="vt-next" href="/contact-us?topic=consultation">
              Request a consultation <FiArrowUpRight aria-hidden="true" />
            </Link>
          </p>
        </div>
        <ContactForm
          key={String(topic) + course}
          initial={topic}
          course={course}
          enabled={Boolean(
            process.env.RESEND_API_KEY && process.env.ENQUIRY_FROM,
          )}
        />
      </main>
      <Footer />
    </>
  );
}
