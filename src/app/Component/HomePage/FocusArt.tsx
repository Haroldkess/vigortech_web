import { FiShield, FiBookOpen, FiCode, FiTrendingUp } from "react-icons/fi";

export default function FocusArt({ id }: { id: string }) {
  const Icon =
    id === "tech"
      ? FiCode
      : id === "education"
        ? FiBookOpen
        : id === "security"
          ? FiShield
          : FiTrendingUp;
  return <Icon className="vt-symbol" aria-hidden size={30} strokeWidth={1.5} />;
}
