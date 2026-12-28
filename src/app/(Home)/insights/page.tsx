import Interior, { Jump } from "@/app/Component/General/Interior";
export const metadata = {
  title: "Engineering notes",
  description:
    "VigorTech notes on testing Flutter lifecycle behaviour and reviewing AI decisions.",
};
export default function Notes() {
  return (
    <Interior
      label="Insights"
      title="Engineering notes"
      description="Short walkthroughs of decisions behind our products and open-source tools."
    >
      <article id="session" className="inner-row">
        <h2>What happens when a biometric prompt returns late?</h2>
        <div>
          <p>
            Open an invoice and request an unlock. While the prompt is still
            waiting, switch apps. When the prompt succeeds, should the invoice
            appear immediately?
          </p>
          <p>
            In Flutter Mobile Security Kit, a change in session state can
            invalidate the pending unlock. The screen stays locked until the
            user completes a fresh check. This keeps a delayed result from
            reopening an old screen.
          </p>
          <p>
            We test that sequence separately from the ordinary success path. In
            the browser demo, try enabling maintenance after unlocking the
            sample invoice. Watch what happens when you restore access.
          </p>
          <Jump href="/#open-source">Try the simulated invoice</Jump>
        </div>
      </article>
      <article className="inner-row">
        <h2>Testing the exceptions in a trading rule</h2>
        <div>
          <p>
            Suppose an analyst is supposed to ignore signals after a session
            closes. Testing it only during the session tells you little about
            that rule.
          </p>
          <p>
            Instead, prepare three examples with the same signal. Place one just
            before closing, one exactly at the boundary and one just after.
            Write down the expected response for each before running the test.
          </p>
          <p>
            A disagreement at the boundary is useful. It gives you a specific
            question to investigate, such as whether the rule includes the
            closing minute. That’s the kind of review Hexarlabs supports.
          </p>
          <Jump href="/work/hexarlabs">Explore Hexarlabs</Jump>
        </div>
      </article>
    </Interior>
  );
}
