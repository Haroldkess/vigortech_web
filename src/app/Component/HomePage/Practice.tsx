import { Jump, Questions } from "../General/Interior";
export default function Practice() {
  return (
    <>
      <section className="vt-wrap vt-block practice" id="process">
        <div className="vt-label">How we work</div>
        <h2>
          From brief to release<span>.</span>
        </h2>
        <ol>
          {[
            [
              "Define",
              "We agree on the user problem, constraints and what the first release needs to prove.",
            ],
            [
              "Prototype",
              "We map the main journey and test tricky interactions before committing to a build.",
            ],
            [
              "Build and test",
              "We deliver in reviewable steps, covering failure cases, access controls and real devices.",
            ],
            [
              "Release",
              "We prepare the rollout, document the handover and agree on what to monitor.",
            ],
          ].map(([title, copy], i) => (
            <li key={title}>
              <strong>0{i + 1}</strong>
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
        <div className="stack">
          Our tools <span>Flutter</span>
          <span>Dart</span>
          <span>Firebase</span>
          <span>Next.js</span>
          <span>TypeScript</span>
        </div>
      </section>
      <section className="vt-wrap vt-block vt-split">
        <div>
          <div className="vt-label">Project questions</div>
          <h2>
            Before we start<span>.</span>
          </h2>
          <p>See how we approach real engineering decisions.</p>
          <Jump href="/insights">Read our engineering notes</Jump>
        </div>
        <Questions
          items={[
            [
              "Can you take over an existing app?",
              "Yes. We start with a walkthrough of the codebase, the release process and the issues your users encounter.",
            ],
            [
              "How much will my project cost?",
              "Tell us which workflows matter most, your target platforms and any deadlines. We’ll use that scope to discuss milestones and pricing.",
            ],
            [
              "Where do AI agents fit in?",
              "We can coordinate product planning, design, implementation and QA agents. You decide which decisions require human approval, including access to data and release.",
            ],
            [
              "Can we start with a security review?",
              "Yes. Tell us about your authentication and data flows. We can agree on the scope of a review before arranging access. Keep credentials out of your enquiry.",
            ],
          ]}
        />
      </section>
    </>
  );
}
