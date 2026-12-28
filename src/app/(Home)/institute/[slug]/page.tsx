import { notFound } from "next/navigation";
import Interior, { Jump, Questions } from "@/app/Component/General/Interior";
import { courses } from "../courses";
import CourseArt from "../CourseArt";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => courses.map(({ slug }) => ({ slug }));
async function course({ params }: Props) {
  const { slug } = await params;
  return courses.find((c) => c.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const c = await course(props);
  return { title: c.title, description: c.intro };
}
export default async function Details(props: Props) {
  const c = await course(props);
  return (
    <Interior
      label={"Institute / Free / " + c.level}
      title={c.title}
      description={c.intro}
      action={<Jump href="/institute#courses">Compare programmes</Jump>}
      art={<CourseArt slug={c.slug} />}
    >
      <section className="inner-row">
        <div>
          <div className="vt-label">Learning path</div>
          <h2>What you’ll practise</h2>
          <p>{c.prereq}</p>
        </div>
        <ol className="milestones">
          {c.modules.map(([title, text], i) => (
            <li key={title}>
              <strong>
                0{i + 1} / {title}
              </strong>
              {text}
            </li>
          ))}
        </ol>
      </section>
      <section className="inner-row">
        <div>
          <h2>Interested in joining?</h2>
          <p>
            This course is free. Register your interest to hear when enrolment
            opens.
          </p>
          <Jump href={"/contact-us?topic=course&course=" + c.slug}>
            Register interest
          </Jump>
        </div>
        <Questions
          items={[
            ["What will I work on?", c.project],
            [
              "When does the course start?",
              "Dates and instructors will be announced when the next cohort is confirmed. Registering interest doesn’t reserve a seat.",
            ],
          ]}
        />
      </section>
    </Interior>
  );
}
