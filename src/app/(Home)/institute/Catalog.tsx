"use client";
import { FiArrowUpRight } from "react-icons/fi";
import { useState } from "react";
import { courses } from "./courses";
import CourseArt from "./CourseArt";
import Link from "next/link";
export default function Catalog() {
  const [term, setTerm] = useState("");
  if (!courses.length)
    return (
      <section id="courses" className="inner-row">
        <h2>Programme enquiries</h2>
        <div>
          <p>
            Enrolment is currently closed. Include your experience level, the
            skill you want to develop and a project you would like to work on.
          </p>
          <Link href="/contact-us?topic=course" className="vt-next">
            Contact the Institute <FiArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    );
  const results = courses.filter((c) =>
    term
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .every((word) =>
        [c.title, c.intro, c.level, "free", c.modules.flat().join(" ")]
          .join(" ")
          .toLowerCase()
          .includes(word),
      ),
  );
  return (
    <section id="courses" className="inner-section">
      <div className="searchline">
        <h2>Courses</h2>
        <input
          type="search"
          aria-label="Search for courses"
          placeholder="Search for courses..."
          value={term}
          onChange={(e) => setTerm(e.target.value)}
        />
      </div>
      <p role="status">
        {results.length
          ? results.length + " programme" + (results.length === 1 ? "" : "s")
          : "No courses match your search."}{" "}
        {term && <button onClick={() => setTerm("")}>Clear search</button>}
      </p>
      <div className="course-grid">
        {results.map((c) => (
          <Link key={c.slug} href={"/institute/" + c.slug}>
            <CourseArt slug={c.slug} />
            <div>
              <div className="vt-label">Free · {c.level}</div>
              <h3>{c.title}</h3>
              <p>{c.intro}</p>
              <strong>
                Course details{" "}
                <FiArrowUpRight
                  className="vt-inline-arrow"
                  aria-hidden="true"
                />
              </strong>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
