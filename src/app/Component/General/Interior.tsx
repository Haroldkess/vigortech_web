import type { ReactNode } from "react";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import NavBar from "./NavBar";
import Footer from "./Footer";
export function Jump({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link className="vt-next" href={href}>
      {children}
      <FiArrowUpRight />
    </Link>
  );
}
export function Questions({ items }: { items: string[][] }) {
  return (
    <div className="studio-faq">
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
export default function Interior({
  label,
  title,
  description,
  action,
  children,
  art,
}: {
  label: string;
  title: string;
  description: string;
  action?: ReactNode;
  children: ReactNode;
  art?: ReactNode;
}) {
  return (
    <>
      <NavBar />
      <main className="interior">
        <header className="inner-cover">
          <div className="vt-wrap">
            <div>
              <div className="vt-label">{label}</div>
              <h1>
                {title}
                <em>.</em>
              </h1>
              <p>{description}</p>
              {action}
            </div>
            {art}
          </div>
        </header>
        <div className="vt-wrap">{children}</div>
      </main>
      <Footer />
    </>
  );
}
