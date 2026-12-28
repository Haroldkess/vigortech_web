import { FiArrowRight } from "react-icons/fi";
const notes: Record<
  string,
  { title: string; body: string; steps: string[]; review: string }
> = {
  hexarlabs: {
    title: "From a trading rule to an approval",
    body: "VigorTech built Hexarlabs as an in-house product. The platform processes market data, checks strategy conditions and records outcomes. MQL5 connects the execution layer to MetaTrader 5.",
    steps: [
      "Market data",
      "Strategy validation",
      "Risk checks and approval",
      "MT5 execution",
    ],
    review:
      "A matching signal and permission to act are separate decisions. An execution request must stay inside the risk limits and approval boundaries set by the user.",
  },
  nervus: {
    title: "Keeping a conversation in context",
    body: "VigorTech leads Flutter and Firebase development across iOS and Android. The team built Aware to explain posts, connected live voice rooms and integrated Flutterwave withdrawals through Cloud Functions.",
    steps: [
      "Original post",
      "Back or Counter",
      "Banter voice room",
      "Aware follow-up",
    ],
    review:
      "Participation and payouts have different requirements. Bank verification and identity checks belong in the withdrawal flow, while location sharing in Aware Circle is for trusted contacts.",
  },
  "the-shop-by-udy": {
    title: "From browsing to personal advice",
    body: "The WordPress storefront connects two journeys. A shopper who knows the texture they want can go straight to a collection. Someone who needs help can move from a product to the salon or WhatsApp concierge.",
    steps: [
      "Campaign",
      "Collection",
      "Currency selection",
      "Shop or ask for advice",
    ],
    review:
      "A useful release check is to switch currency partway through browsing, then check that the chosen style and displayed currency stay consistent through checkout.",
  },
};
export default function Engineering({ slug }: { slug: string }) {
  const n = notes[slug];
  return (
    <section className="vt-wrap inner-row case-notes">
      <div>
        <div className="vt-label">Product decisions</div>
        <h2>{n.title}</h2>
        <p>{n.body}</p>
      </div>
      <div>
        <ol>
          {n.steps.map((step, i) => (
            <li key={step}>
              {i > 0 && <FiArrowRight aria-hidden />}
              {step}
            </li>
          ))}
        </ol>
        <p>{n.review}</p>
      </div>
    </section>
  );
}
