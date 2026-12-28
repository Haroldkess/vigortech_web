import { FiArrowUpRight } from "react-icons/fi";
import Link from "next/link";
import Image from "next/image";
const groups = [
  [
    ["Our work", "/#work"],
    ["Services", "/#services"],
    ["Testimonials", "/#testimonials"],
    ["Open source", "/#open-source"],
  ],
  [
    ["About us", "/about-us"],
    ["Careers", "/career"],
    ["Newsletter", "/#newsletter"],
    ["Institute", "/institute"],
  ],
  [
    ["LinkedIn", "https://www.linkedin.com/company/vigor-tech-ltd-vt/"],
    ["Instagram", "https://www.instagram.com/vigortechofficial/"],
    ["X", "https://x.com/vigortech"],
  ],
];
export default function Footer() {
  return (
    <footer className="vt-footer">
      <div className="vt-wrap">
        <div className="vt-footgrid">
          <div>
            <Link href="/">
              <Image
                unoptimized
                src="/logo.png"
                alt="VigorTech"
                width={143}
                height={36}
              />
            </Link>
            <Link href="/contact-us">
              Get in touch{" "}
              <FiArrowUpRight className="vt-inline-arrow" aria-hidden="true" />
            </Link>
          </div>
          {groups.map((group) => (
            <div key={group[0][0]}>
              {group.map(([name, url]) => (
                <Link key={url} href={url}>
                  {name}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="legal">
          <Link href="/insights">Insights</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>
        <small>© {new Date().getFullYear()} VigorTech · Enugu, Nigeria</small>
      </div>
    </footer>
  );
}
