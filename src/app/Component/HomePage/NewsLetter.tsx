import ContactForm from "../ContactUsPage/Form";
export default function NewsLetter() {
  return (
    <section className="vt-block vt-letter" id="newsletter">
      <div className="vt-wrap">
        <div className="vt-label">VigorTech newsletter</div>
        <h2>
          What we’re building next<span>.</span>
        </h2>
        <p>
          Get product updates, open-source releases and new course dates in your
          inbox.
        </p>
        <ContactForm
          initial="newsletter"
          compact
          enabled={Boolean(
            process.env.RESEND_API_KEY && process.env.ENQUIRY_FROM,
          )}
        />
      </div>
    </section>
  );
}
