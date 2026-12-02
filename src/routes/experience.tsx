import { createFileRoute } from "@tanstack/react-router";
import { ExperienceSection } from "@/components/portfolio/sections";
import { portfolioHead } from "@/lib/portfolio-data";
export const Route = createFileRoute("/experience")({
  head: () =>
    portfolioHead(
      "Experience",
      "Masood Shaik’s Generative AI and LLM internship at NxtWave and Computer Science education at VIT.",
    ),
  component: () => (
    <main className="route-page">
      <ExperienceSection />
    </main>
  ),
});
