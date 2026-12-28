"use client";
import StoryAvatar from "./StoryAvatar";
import { useState } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

const testimonials = [
  {
    quote:
      "After completing VigorTech’s full-stack coding bootcamp, I launched my first freelance gig in just two months. Their mentor support and project-based curriculum really deliver.",
    name: "Yoma Davids",
    role: "VigorTech Institute trainee",
  },
  {
    quote:
      "VigorTech’s end-to-end integration platform slashed our deployment time in half. Their team turned a tangled legacy system into a lightning fast, cloud native solution no magic wand required!",
    name: "Chidi Okeke",
    role: "CTO, TransAfric Logistics",
  },
  {
    quote:
      "I thought UI/UX was just wireframes until VigorTech’s immersive design course showed me how to craft experiences that users actually love. My portfolio went from meh to WOW.",
    name: "Emmanuel Nwosu",
    role: "UX Designer, BrightWave Studios",
  },
  {
    quote:
      "VigorTech’s mentorship and hands-on projects helped me land a job at a top tech company within three months. The community and support are unmatched.",
    name: "Adaobi Eze",
    role: "Software Engineer, TechNova",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];
  const move = (step: number) =>
    setIndex((i) => (i + step + testimonials.length) % testimonials.length);
  return (
    <section className="vt-stories" id="testimonials" aria-label="Testimonials">
      <svg
        className="vt-ribbon"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {Array.from({ length: 24 }, (_, i) => (
          <path
            key={i}
            d={`M-20 ${60 + i * 6} C390 ${380 - i * 11} 700 ${-120 + i * 21} 1460 ${172 - i * 5}`}
          />
        ))}
      </svg>
      <div className="vt-wrap vt-block">
        <div className="vt-label">Testimonials</div>
        <div className="vt-heading">
          <h2>
            Clients and learners<span>.</span>
          </h2>
          <div className="vt-controls">
            <span>
              0{index + 1} / 0{testimonials.length}
            </span>
            <button aria-label="Previous testimonial" onClick={() => move(-1)}>
              <FiArrowLeft />
            </button>
            <button aria-label="Next testimonial" onClick={() => move(1)}>
              <FiArrowRight />
            </button>
          </div>
        </div>
        <div className="vt-quotes">
          <figure aria-live="polite" aria-atomic="true">
            <div key={index}>
              <svg
                className="vt-mark"
                width="52"
                height="36"
                viewBox="0 0 52 36"
                aria-hidden="true"
              >
                <path
                  fill="currentColor"
                  d="M0 36V22Q0 5 22 0V6Q10 10 10 18H21V36ZM29 36V22Q29 5 51 0V6Q39 10 39 18H50V36Z"
                />
              </svg>
              <blockquote>{current.quote}</blockquote>
              <figcaption>
                <StoryAvatar index={index} />
                <span>
                  {current.name}
                  <small>{current.role}</small>
                </span>
              </figcaption>
            </div>
          </figure>
          <div className="vt-people">
            {testimonials.map(({ name, role }, i) => (
              <button
                key={name}
                aria-label={name}
                aria-pressed={index === i}
                onClick={() => setIndex(i)}
              >
                <StoryAvatar index={i} />
                <span>
                  {name}
                  <small>{role}</small>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
