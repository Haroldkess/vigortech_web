import Interior, { Jump } from "@/app/Component/General/Interior";
import Catalog from "./Catalog";
export const metadata = {
  title: "VigorTech Institute",
  description:
    "Explore free courses in AI agent teams, mobile security and responsible AI for trading at VigorTech Institute.",
};
export default function Institute() {
  return (
    <Interior
      label="VigorTech Institute"
      title="Free courses for practical skills"
      description="Build with AI agents, secure a mobile app or test a trading idea. Explore each syllabus and register your interest for the next cohort."
      action={<Jump href="#courses">Explore courses</Jump>}
    >
      <Catalog />
    </Interior>
  );
}
