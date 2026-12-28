import Interior from "@/app/Component/General/Interior";
import { inbox } from "@/app/contact";
export const metadata = {
  title: "Privacy notice",
  description:
    "How VigorTech handles enquiries, mailing list requests and career introductions.",
};
export default function Privacy() {
  return (
    <Interior
      label="VigorTech"
      title="Privacy notice"
      description="This notice covers the information you share through this website."
    >
      <section className="inner-row">
        <h2>When you contact us</h2>
        <div>
          <p>
            VigorTech uses your email address, name and message to respond to
            your request. Project budgets, timelines and portfolio links help us
            assess your enquiry. We use career introductions to consider you for
            relevant roles.
          </p>
          <p>
            Email requests go through your email app or, where enabled, our
            delivery provider Resend. The website host may process technical
            information such as IP addresses to deliver pages and limit spam.
            Please avoid sending credentials or confidential records.
          </p>
        </div>
      </section>
      <section className="inner-row">
        <h2>Your choices</h2>
        <div>
          <p>
            Newsletter requests are handled separately from other enquiries. You
            can ask to leave the list at any time. Messages remain in the
            receiving mailbox until removed. External websites have their own
            privacy practices.
          </p>
          <p>
            To ask about access, corrections, removal or unsubscribing, contact{" "}
            <a className="vt-next" href={"mailto:" + inbox}>
              {inbox}
            </a>
            .
          </p>
        </div>
      </section>
    </Interior>
  );
}
