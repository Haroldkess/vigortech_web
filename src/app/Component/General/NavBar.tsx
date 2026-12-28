"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiChevronDown, FiMenu, FiX } from "react-icons/fi";

const links = [
  ["Our work", "/#work"],
  ["Services", "/#services"],
  ["Open source", "/#open-source"],
  ["Institute", "/institute"],
];
export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [company, setCompany] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const co = useRef<HTMLButtonElement>(null);
  function close() {
    setOpen(false);
    setCompany(false);
  }
  useEffect(() => {
    function outside(e: Event) {
      if (!nav.current?.contains(e.target as Node)) close();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);
  return (
    <nav
      className="vt-nav"
      ref={nav}
      aria-label="Main"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (company) {
            setCompany(false);
            co.current?.focus();
          } else if (open) {
            close();
            toggle.current?.focus();
          }
        }
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) close();
      }}
    >
      <Link href="/" aria-label="VigorTech home">
        <Image
          unoptimized
          src="/logo.png"
          alt="VigorTech"
          width={149}
          height={37}
        />
      </Link>
      <button
        className="vt-menu"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="vt-links"
        ref={toggle}
        onClick={() => {
          setOpen(!open);
          setCompany(false);
        }}
      >
        {open ? <FiX /> : <FiMenu />}
      </button>
      <div id="vt-links" data-open={open}>
        {links.map(([label, url]) => (
          <Link key={url} href={url}>
            {label}
          </Link>
        ))}
        <div className="vt-company">
          <button
            ref={co}
            aria-expanded={company}
            onClick={() => setCompany(!company)}
          >
            Company <FiChevronDown />
          </button>
          {company && (
            <div>
              <Link href="/about-us">About us</Link>
              <Link href="/focus-area">Our focus</Link>
              <Link href="/career">Careers</Link>
              <Link href="/insights">Insights</Link>
              <Link href="/contact-us">Contact</Link>
            </div>
          )}
        </div>
        <Link href="/contact-us" className="vt-button">
          Start a project <FiArrowUpRight />
        </Link>
      </div>
    </nav>
  );
}
