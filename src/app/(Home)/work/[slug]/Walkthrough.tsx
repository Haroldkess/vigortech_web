"use client";
import { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";

const examples: Record<string, string[]> = {
  hexarlabs: [
    "A trader adds a rule to My Clone. Ignore signals that arrive after the session closes.",
    "A saved example contains a signal one minute after closing. The expected decision is to skip it.",
    "If the analyst accepts the signal, compare its timestamp with the session boundary to find the mismatch.",
  ],
  nervus: [
    "A creator asks whether a four-day workweek would suit their team. Readers can back the idea or counter it.",
    "A listener joins the Banter room and hears how different teams would handle Friday support.",
    "Someone joining late asks Aware what prompted the discussion before sharing their own experience.",
  ],
  "the-shop-by-udy": [
    "A shopper compares two curl patterns in the campaign photos before opening a collection.",
    "A customer shopping from London chooses pounds to compare the prices of two styles.",
    "Before booking a salon visit, the shopper asks the concierge which style suits their routine.",
  ],
};
export default function Walkthrough({
  slug,
  steps,
}: {
  slug: string;
  steps: string[][];
}) {
  const [open, setOpen] = useState(0);
  return (
    <div className="study-steps">
      {steps.map(([name, copy], i) => (
        <div key={name}>
          <h3>
            <button
              aria-expanded={open === i}
              aria-controls={"step-" + i}
              onClick={() => setOpen(open === i ? -1 : i)}
            >
              <span>0{i + 1}</span>
              {name}
              {open === i ? <FiMinus /> : <FiPlus />}
            </button>
          </h3>
          <div id={"step-" + i} hidden={open !== i}>
            <p>{copy}</p>
            <aside>
              <strong>Example</strong>
              {examples[slug][i]}
            </aside>
          </div>
        </div>
      ))}
    </div>
  );
}
