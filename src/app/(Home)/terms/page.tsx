import Interior, { Jump } from "@/app/Component/General/Interior";
export const metadata = {
  title: "Website terms",
  description:
    "Using VigorTech’s website, product examples and open-source resources.",
};
export default function Terms() {
  return (
    <Interior
      label="VigorTech"
      title="Website terms"
      description="These terms cover browsing this site and contacting our team."
    >
      <section className="inner-row">
        <h2>Enquiries and examples</h2>
        <div>
          <p>
            Submitting a request starts a conversation. It does not confirm a
            booking, job, course place or project agreement. We agree on scope,
            dates and fees separately.
          </p>
          <p>
            Product walkthroughs include illustrative scenarios. The trading
            examples explain software behaviour and offer no investment
            recommendations or guarantees.
          </p>
        </div>
      </section>
      <section className="inner-row">
        <h2>Content and links</h2>
        <div>
          <p>
            Product names, images and logos belong to their respective owners.
            Open-source software is available under the licence in its
            repository. External services set their own terms.
          </p>
          <p>
            Use the enquiry form for genuine requests and only share material
            you have permission to send.
          </p>
          <Jump href="/contact-us">Contact VigorTech</Jump>
        </div>
      </section>
    </Interior>
  );
}
