import { createFileRoute } from "@tanstack/react-router";
import { ContactSection } from "@/components/portfolio/sections";
import { portfolioHead } from "@/lib/portfolio-data";
export const Route = createFileRoute("/contact")({
  head: () =>
    portfolioHead(
      "Let’s Connect",
      "Connect with Masood Shaik for Generative AI and machine learning engineering opportunities in Dubai and beyond.",
    ),
  component: () => (
    <main className="route-page">
      <ContactSection />
    </main>
  ),
});
