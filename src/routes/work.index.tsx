import { createFileRoute } from "@tanstack/react-router";
import { WorkSection } from "@/components/portfolio/sections";
import { portfolioHead } from "@/lib/portfolio-data";
export const Route = createFileRoute("/work/")({
  head: () =>
    portfolioHead(
      "Selected Work",
      "Explore Masood Shaik’s AI projects: FraudLens AI, KnowledgeOS AI and explainable colorectal cancer detection.",
    ),
  component: () => (
    <main className="route-page">
      <WorkSection full />
    </main>
  ),
});
