import Interior, { Jump, Questions } from "@/app/Component/General/Interior";
export const metadata = {
  title: "Careers and internships",
  description:
    "Explore working at VigorTech and introduce yourself for future roles or internships.",
};
export default function Careers() {
  return (
    <Interior
      label="Careers"
      title="Work with our team"
      description="We bring design, software development and quality assurance together in Enugu and remotely. Show us a project you helped ship and the decisions behind it."
      action={<Jump href="#openings">Roles and internships</Jump>}
    >
      <section className="inner-row" id="openings">
        <div>
          <div className="vt-label">Current openings</div>
          <h2>Stay in touch</h2>
          <p>
            There are no vacancies listed right now. You can still share your
            portfolio for future opportunities.
          </p>
        </div>
        <div>
          <h3>Experienced candidates</h3>
          <p>
            Include your preferred role, a project link and your contribution.
          </p>
          <Jump href="/contact-us?topic=career">Introduce yourself</Jump>
          <h3>Internships</h3>
          <p>
            Share what you’re learning, a sample of your work and your
            availability. This is an expression of interest.
          </p>
          <Jump href="/contact-us?topic=internship">Register interest</Jump>
        </div>
      </section>
      <section className="inner-row">
        <h2>Working here</h2>
        <Questions
          items={[
            [
              "How does the team work?",
              "Designers, engineers and QA work on the same user journey. We review the flow together and test the details before release.",
            ],
            [
              "What support is available?",
              "Mentorship, flexible schedules and remote arrangements depend on the role. We’ll confirm the benefits and working hours with each opening.",
            ],
            [
              "Do I need to take an Institute course?",
              "You can send an introduction directly through this page. The Institute has a separate enrolment process.",
            ],
          ]}
        />
      </section>
    </Interior>
  );
}
