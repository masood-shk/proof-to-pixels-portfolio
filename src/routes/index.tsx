import { useEffect, useRef, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, ArrowDown, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  WorkSection,
  SkillsSection,
  ExperienceSection,
  AboutSection,
  ContactSection,
} from "@/components/portfolio/sections";
import { portfolioHead } from "@/lib/portfolio-data";
import heroPortrait from "@/assets/masood-hero-portrait.webp.asset.json";
import masoodPortrait from "@/assets/masood-portrait.webp.asset.json";
export const Route = createFileRoute("/")({
  head: () =>
    portfolioHead(
      "Masood. Generative AI & Machine Learning Engineer",
      "Masood Shaik builds purposeful AI experiences. Explore award-winning FraudLens AI, RAG knowledge systems and machine learning projects.",
    ),
  component: Index,
});
const titles = ["Generative AI Engineer", "LLM Developer", "Machine Learning Engineer"];
function Index() {
  const [titleIndex, setTitleIndex] = useState(0);
  const artwork = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = setInterval(() => setTitleIndex((index) => (index + 1) % titles.length), 3400);
    return () => clearInterval(interval);
  }, []);
  return (
    <main>
      <section
        className="hero"
        onPointerMove={(event) => {
          if (!artwork.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            return;
          const rect = event.currentTarget.getBoundingClientRect();
          artwork.current.style.setProperty(
            "--pointer-x",
            `${((event.clientX - rect.left) / rect.width - 0.5) * 20}px`,
          );
          artwork.current.style.setProperty(
            "--pointer-y",
            `${((event.clientY - rect.top) / rect.height - 0.5) * 20}px`,
          );
        }}
        onPointerLeave={() => {
          artwork.current?.style.setProperty("--pointer-x", "0px");
          artwork.current?.style.setProperty("--pointer-y", "0px");
        }}
      >
        <div className="hero-topline">
          <span className="eyebrow">A CURIOUS MIND. AN AI BUILDER.</span>
          <span className="availability">
            <i /> Open to opportunities
          </span>
        </div>
        <h1 className="hero-name" aria-label="Masood.">
          {"MASOOD".split("").map((letter, index) => (
            <span className={`letter letter-${index}`} key={index}>
              {letter}
            </span>
          ))}
          <span className="hero-period">.</span>
        </h1>
        <div className="hero-artwork" ref={artwork}>
          <img
            src={masoodPortrait.url}
            alt="Portrait of Masood Shaik, Generative AI and Machine Learning Engineer"
            fetchPriority="high"
          />
          <span className="artwork-caption">
            <span className="cross-mark">+</span> COMPLEX IDEAS. CONNECTED.
          </span>
        </div>
        <div className="hero-intro">
          <div className="role-line">
            <span className="role-mark" />
            <span key={titleIndex} className="rotating-role">
              {titles[titleIndex]}
            </span>
          </div>
          <p>
            I build intelligent systems
            <br />
            that make a real difference.
          </p>
          <div className="hero-actions">
            <Button variant="portfolio" asChild>
              <Link to="/work">
                Explore my work <ArrowUpRight />
              </Link>
            </Button>
            <Button variant="quiet" asChild>
              <Link to="/contact">
                Let’s connect <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
        <div className="hero-bottom">
          <span>
            <MapPin size={13} /> BASED IN DUBAI, UAE
          </span>
          <span className="hero-bottom-center">HUMAN CURIOSITY × MACHINE INTELLIGENCE</span>
          <Button
            variant="quiet"
            className="scroll-button"
            onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}
          >
            SCROLL TO EXPLORE <ArrowDown size={15} />
          </Button>
        </div>
      </section>
      <WorkSection />
      <SkillsSection />
      <ExperienceSection />
      <AboutSection />
      <ContactSection />
    </main>
  );
}
