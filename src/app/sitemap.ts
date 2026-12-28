import type { MetadataRoute } from "next";
import { projects } from "./Component/HomePage/Work";
import { courses } from "./(Home)/institute/courses";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "about-us",
    "focus-area",
    "institute",
    "career",
    "contact-us",
    "insights",
    "privacy",
    "terms",
    ...projects.map((p) => "work/" + p.slug),
    ...courses.map((c) => "institute/" + c.slug),
  ].map((path) => ({ url: "https://vigortech.org/" + path }));
}
