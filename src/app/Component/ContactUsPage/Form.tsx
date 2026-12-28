"use client";
import { FiArrowUpRight } from "react-icons/fi";
import { useState } from "react";
import Link from "next/link";
import {
  topics,
  inbox,
  services,
  budgets,
  timelines,
  describe,
} from "../../contact";
import { courses } from "../../(Home)/institute/courses";
export default function ContactForm({
  initial = "project",
  course = "",
  compact = false,
  enabled = false,
}: {
  initial?: string;
  course?: string;
  compact?: boolean;
  enabled?: boolean;
}) {
  const [topic, setTopic] = useState(
    Object.hasOwn(topics, initial) ? initial : "project",
  );
  const [status, setStatus] = useState("");
  const [fallback, setFallback] = useState("");
  const [busy, setBusy] = useState(false);
  const subscription = ["newsletter", "unsubscribe"].includes(topic),
    hiring = ["career", "internship"].includes(topic);
  function reset() {
    setStatus("");
    setFallback("");
  }
  return (
    <form
      method="post"
      className={compact ? "vt-form subscription" : "vt-form"}
      onChange={reset}
      onSubmit={async (e) => {
        e.preventDefault();
        if (busy) return;
        const data = Object.fromEntries(
          new FormData(e.currentTarget),
        ) as Record<string, string>;
        if (!subscription && (!data.name.trim() || !data.message.trim())) {
          setStatus("Enter a name and a short message.");
          return;
        }
        const subject = topics[topic as keyof typeof topics];
        const draft =
          "mailto:" +
          inbox +
          "?subject=" +
          encodeURIComponent(subject) +
          "&body=" +
          encodeURIComponent(describe(data));
        if (enabled) {
          setBusy(true);
          try {
            const res = await fetch("/api/enquiry", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(data),
            });
            if (res.status === 202) {
              setStatus(
                subscription
                  ? "Request received. The team will update the mailing list."
                  : "Thanks. Your message was accepted for delivery.",
              );
              return;
            }
            if (res.status === 400) {
              setStatus(
                "Check your email address and message, then try again.",
              );
              return;
            }
          } catch {
          } finally {
            setBusy(false);
          }
          setStatus(
            "We couldn’t confirm delivery. You can send the request by email instead.",
          );
        } else {
          window.location.href = draft;
          setStatus(
            "Send the draft in your email app. If it didn’t open, copy the message below.",
          );
        }
        setFallback(draft);
      }}
    >
      <fieldset disabled={busy}>
        <input hidden name="website" autoComplete="off" />
        {compact ? (
          <input type="hidden" name="topic" value={topic} />
        ) : (
          <label>
            How can we help?
            <select
              name="topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            >
              {Object.entries(topics).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </label>
        )}
        {!subscription && (
          <label>
            Your name
            <input name="name" required autoComplete="name" maxLength={80} />
          </label>
        )}
        <label>
          <span className={compact ? "sr-only" : ""}>Email address</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={180}
            placeholder="you@example.com"
          />
        </label>
        {topic === "course" && courses.length > 0 && (
          <label>
            Programme
            <select
              name="course"
              defaultValue={courses.find((c) => c.slug === course)?.title || ""}
            >
              <option value="">Help me choose</option>
              {courses.map((c) => (
                <option key={c.slug}>{c.title}</option>
              ))}
            </select>
          </label>
        )}
        {topic === "project" &&
          [
            ["service", "Project type", services],
            ["budget", "Budget (USD)", budgets],
            ["timeline", "Timeline", timelines],
          ].map(([name, label, values]) => (
            <label key={String(name)}>
              {label}
              <select name={String(name)}>
                {(values as string[]).map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
          ))}
        {hiring && (
          <label>
            Portfolio or CV link
            <input
              type="url"
              name="portfolio"
              placeholder="https://"
              maxLength={240}
            />
          </label>
        )}
        {!subscription && (
          <label>
            {hiring
              ? "Your experience and availability"
              : topic === "consultation"
                ? "What would you like to discuss? Include your time zone and preferred times."
                : "Tell us more"}
            <textarea name="message" required maxLength={1800} rows={4} />
          </label>
        )}
        <button className="vt-button" type="submit">
          {busy
            ? "Sending…"
            : !enabled
              ? compact
                ? "Subscribe by email"
                : "Open email draft"
              : subscription
                ? "Send request"
                : "Send message"}{" "}
          <FiArrowUpRight aria-hidden="true" />
        </button>
      </fieldset>
      <small>
        {!enabled && "Review and send the draft in your email app. "}
        <Link href="/privacy">Privacy</Link>
        {compact && (
          <>
            {" "}
            · <Link href="/contact-us?topic=unsubscribe">Unsubscribe</Link>
          </>
        )}
      </small>
      <p role="status">{status}</p>
      {fallback && (
        <>
          <a href={fallback}>Email {inbox}</a>
          <textarea
            aria-label="Your email draft"
            readOnly
            onFocus={(e) => e.target.select()}
            value={decodeURIComponent(fallback.split("&body=")[1])}
            rows={4}
          />
          <button
            type="button"
            className="vt-next"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(
                  decodeURIComponent(fallback.split("&body=")[1]),
                );
                setStatus("Message copied.");
              } catch {
                setStatus("Select the draft and copy it manually.");
              }
            }}
          >
            Copy message
          </button>
        </>
      )}
    </form>
  );
}
