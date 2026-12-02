import { createFileRoute } from "@tanstack/react-router";
import { AboutSection, ContactSection } from "@/components/portfolio/sections";
import { portfolioHead } from "@/lib/portfolio-data";
export const Route = createFileRoute("/about")({
  head: () =>
    portfolioHead(
      "About",
      "Meet Masood Shaik, a Dubai-based Generative AI and Machine Learning Engineer, VIT graduate and curious builder.",
    ),
  component: () => (
    <main className="route-page">
      <AboutSection />
      <ContactSection />
    </main>
  ),
});
