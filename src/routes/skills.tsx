import { createFileRoute } from "@tanstack/react-router";
import { SkillsSection } from "@/components/portfolio/sections";
import { portfolioHead } from "@/lib/portfolio-data";
export const Route = createFileRoute("/skills")({
  head: () =>
    portfolioHead(
      "Skills & Toolkit",
      "Explore Masood Shaik’s skills in Generative AI, machine learning, backend engineering, frontend development and tools.",
    ),
  component: () => (
    <main className="route-page">
      <SkillsSection />
    </main>
  ),
});
