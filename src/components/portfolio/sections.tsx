import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowRight,
  Trophy,
  MapPin,
  Download,
  Mail,
  Linkedin,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects, skillGroups, type SkillCategory } from "@/lib/portfolio-data";
import cv from "@/assets/masood-cv.pdf.asset.json";

export function ProjectVisual({ kind }: { kind: string }) {
  return (
    <div
      className={`project-visual visual-${kind}`}
      aria-label={
        kind === "fraud"
          ? "Conceptual invoice risk analysis diagram"
          : kind === "knowledge"
            ? "Conceptual document retrieval diagram"
            : "Conceptual ensemble learning diagram"
      }
    >
      <div className="visual-grid" />
      {kind === "fraud" ? (
        <>
          <span className="diagram-label">INTELLIGENCE, NOT GUESSWORK.</span>
          <div className="invoice-stack">
            <div className="invoice-sheet behind" />
            <div className="invoice-sheet">
              <span className="sheet-heading">INVOICE</span>
              <span className="sheet-line" />
              <span className="sheet-line short" />
              <div className="sheet-table" />
              <span className="sheet-line" />
              <span className="sheet-line short" />
            </div>
            <div className="scan-frame">
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="risk-tag">
              <span className="risk-dot" /> Anomaly detected <ArrowUpRight size={13} />
            </div>
          </div>
          <span className="diagram-foot">SEMANTIC SEARCH → EXPLAINABLE AI</span>
        </>
      ) : kind === "knowledge" ? (
        <>
          <span className="diagram-label">FROM INFORMATION TO UNDERSTANDING.</span>
          <div className="knowledge-diagram">
            <div className="document-node">
              <span />
              <span />
              <span />
            </div>
            <div className="document-node second">
              <span />
              <span />
              <span />
            </div>
            <div className="knowledge-line" />
            <div className="core-node">
              K<span>OS</span>
            </div>
            <div className="answer-node">
              Grounded
              <br />
              answers <ArrowUpRight size={18} />
            </div>
          </div>
          <span className="diagram-foot">DOCUMENTS → CONTEXT → KNOWLEDGE</span>
        </>
      ) : (
        <>
          <span className="diagram-label">A CLOSER LOOK. A CLEARER EXPLANATION.</span>
          <div className="medical-diagram">
            <div className="medical-cell" />
            <div className="medical-cell cell-two" />
            <div className="medical-cell cell-three" />
            <div className="medical-crosshair" />
            <span className="ensemble-label">
              CNN + ViT
              <br />
              <small>Ensemble learning</small>
            </span>
          </div>
          <span className="diagram-foot">VISION → PREDICTION → INTERPRETATION</span>
        </>
      )}
    </div>
  );
}
export function WorkSection({ full = false }: { full?: boolean }) {
  return (
    <section className="section work-section" id="work">
      <div className="section-heading reveal">
        <div>
          <span className="eyebrow">01 / SELECTED WORK</span>
          <h2>Ideas, engineered.</h2>
        </div>
        <p>
          A few things I’ve built.
          <br />
          Real problems. Thoughtful AI.
        </p>
      </div>
      <div className="project-grid">
        {projects.slice(0, full ? 3 : 2).map((project) => (
          <Link
            key={project.slug}
            to="/work/$slug"
            params={{ slug: project.slug }}
            className="project-card reveal"
          >
            <ProjectVisual kind={project.visual} />
            <div className="project-info">
              <div className="project-topline">
                <span className="eyebrow">{project.category}</span>
                {project.achievement && (
                  <span className="award">
                    <Trophy size={12} /> HACKATHON WINNER
                  </span>
                )}
              </div>
              <div className="project-title">
                <h3>{project.name}</h3>
                <span className="project-arrow">
                  <ArrowUpRight size={23} />
                </span>
              </div>
              <p>{project.description}</p>
              <div className="tags">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
      {!full && (
        <Button asChild variant="quiet" className="all-work">
          <Link to="/work">
            All projects <ArrowUpRight />
          </Link>
        </Button>
      )}
    </section>
  );
}
export function SkillsSection() {
  const [category, setCategory] = useState<SkillCategory>("Generative AI");
  return (
    <section className="section skill-section">
      <div className="section-heading reveal">
        <div>
          <span className="eyebrow">02 / MY TOOLKIT</span>
          <h2>
            Built on curiosity.
            <br />
            Backed by skills.
          </h2>
        </div>
        <p>
          From the model to the interface.
          <br />
          The tools behind the work.
        </p>
      </div>
      <div className="skill-tabs" role="tablist" aria-label="Skill categories">
        {(Object.keys(skillGroups) as SkillCategory[]).map((item) => (
          <Button
            key={item}
            variant="category"
            role="tab"
            id={`tab-${item.replaceAll(" ", "-")}`}
            aria-controls="skill-panel"
            aria-selected={item === category}
            onClick={() => setCategory(item)}
          >
            {item}
            <ArrowUpRight size={15} />
          </Button>
        ))}
      </div>
      <div
        className="skill-panel"
        id="skill-panel"
        role="tabpanel"
        aria-labelledby={`tab-${category.replaceAll(" ", "-")}`}
        key={category}
      >
        {skillGroups[category].map((skill, index) => (
          <div className="skill-item" key={skill}>
            <span className="skill-number">{String(index + 1).padStart(2, "0")}</span>
            {skill}
            <Plus size={15} />
          </div>
        ))}
      </div>
    </section>
  );
}
export function ExperienceSection() {
  return (
    <section className="section experience-section">
      <div className="section-heading reveal">
        <div>
          <span className="eyebrow">03 / THE JOURNEY</span>
          <h2>Learning by building.</h2>
        </div>
      </div>
      <div className="timeline">
        <article className="timeline-entry reveal">
          <span className="timeline-date">JUN — AUG 2026</span>
          <div>
            <span className="eyebrow">NXTWAVE DISRUPTIVE TECHNOLOGIES</span>
            <h3>Generative AI & LLM Intern</h3>
            <p>
              Built LLM-powered features with Python, OpenAI and Gemini. Worked on RAG pipelines,
              prompt and retrieval tuning, and AI prototypes alongside the team.
            </p>
            <div className="tags">
              <span>RAG pipelines</span>
              <span>Prompt engineering</span>
              <span>LLM applications</span>
            </div>
          </div>
        </article>
        <article className="timeline-entry reveal">
          <span className="timeline-date">2021 — 2026</span>
          <div>
            <span className="eyebrow">VELLORE INSTITUTE OF TECHNOLOGY</span>
            <h3>Computer Science & Engineering</h3>
            <p>
              Integrated Master’s (BS + MS), VIT, Vellore, India. A foundation in computer science,
              explored through machine learning and real-world applications.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
export function AboutSection() {
  return (
    <section className="section about-section">
      <span className="eyebrow reveal">04 / THE PERSON BEHIND THE CODE</span>
      <div className="about-layout">
        <h2 className="reveal">
          Curious mind.
          <br />
          Builder at heart.
        </h2>
        <div className="reveal">
          <p className="about-lead">
            I’m Masood. I turn my curiosity about AI into things people can actually use.
          </p>
          <p>
            Whether it’s finding suspicious invoices, connecting scattered knowledge, or making
            medical models more interpretable, I’m drawn to work where intelligence has a practical
            purpose.
          </p>
          <p>
            After studying Computer Science at VIT and building LLM applications at NxtWave, I’m
            ready for the next problem worth solving.
          </p>
          <div className="about-details">
            <span>
              <MapPin size={15} /> Dubai, UAE
            </span>
            <span className="availability">
              <i /> Immediate joiner
            </span>
          </div>
          <Button variant="quiet" asChild>
            <a href={cv.url} download="Masood-CV.pdf" target="_blank" rel="noreferrer">
              Download my CV <Download />
            </a>
          </Button>
        </div>
      </div>
      <div className="certifications">
        <span className="eyebrow">ALWAYS LEARNING</span>
        <span>
          Generative AI with LLMs <small>DeepLearning.AI</small>
        </span>
        <span>
          Azure Fundamentals <small>Microsoft · AZ-900</small>
        </span>
        <span>
          MERN Stack <small>Web Development Certification</small>
        </span>
      </div>
    </section>
  );
}
export function ContactSection() {
  const [copied, setCopied] = useState(false);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("masoodshaikk23@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }
  return (
    <section className="section contact-section">
      <span className="eyebrow">05 / WHAT’S NEXT?</span>
      <div className="contact-heading">
        <h2>
          Let’s build
          <br />
          something meaningful<span>.</span>
        </h2>
        <Button variant="portfolio" size="icon" asChild className="contact-arrow">
          <a href="mailto:masoodshaikk23@gmail.com" aria-label="Email Masood">
            <ArrowUpRight />
          </a>
        </Button>
      </div>
      <div className="contact-links">
        <Button variant="quiet" asChild>
          <a href="mailto:masoodshaikk23@gmail.com">
            <Mail /> masoodshaikk23@gmail.com <ArrowUpRight />
          </a>
        </Button>
        <Button variant="quiet" onClick={copyEmail} aria-live="polite">
          {copied ? "Email copied" : "Copy email"} <Plus />
        </Button>
        <Button variant="quiet" asChild>
          <a href="https://www.linkedin.com/in/masoodshaik23" target="_blank" rel="noreferrer">
            <Linkedin /> LinkedIn <ArrowUpRight />
          </a>
        </Button>
      </div>
      <p className="contact-note">Based in Dubai. Open to AI engineering opportunities.</p>
      <a className="phone-link" href="tel:+971508580774">
        +971 50 858 0774 <ArrowRight size={14} />
      </a>
    </section>
  );
}
