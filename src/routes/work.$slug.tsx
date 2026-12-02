import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectVisual } from "@/components/portfolio/sections";
import { projects, portfolioHead } from "@/lib/portfolio-data";
export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = projects.find((item) => item.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) =>
    portfolioHead(
      loaderData?.project.name ?? "Project unavailable",
      loaderData?.project.summary ?? "Explore Masood Shaik’s AI engineering work.",
    ),
  component: CaseStudy,
});
function CaseStudy() {
  const { project } = Route.useLoaderData();
  return (
    <main className="case-study">
      <Button asChild variant="quiet">
        <Link to="/work">
          <ArrowLeft /> Back to work
        </Link>
      </Button>
      <div className="case-heading">
        <span className="eyebrow">{project.category} / CASE STUDY</span>
        <h1>
          {project.name}
          <span>.</span>
        </h1>
        <p>{project.summary}</p>
        {project.achievement && (
          <div className="case-award">
            <Trophy size={17} /> {project.achievement}
          </div>
        )}
        <div className="tags">
          {project.technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </div>
      <ProjectVisual kind={project.visual} />
      <div className="case-body">
        <section className="reveal">
          <span className="eyebrow">01 / THE PROBLEM</span>
          <h2>A problem worth solving.</h2>
          <p>{project.problem}</p>
        </section>
        <section className="reveal">
          <span className="eyebrow">02 / THE APPROACH</span>
          <h2>Intelligence with a purpose.</h2>
          <p>{project.approach}</p>
        </section>
        <section className="reveal">
          <span className="eyebrow">03 / ARCHITECTURE</span>
          <h2>How it comes together.</h2>
          <div className="architecture-flow">
            {project.architecture.map((stage, i) => (
              <div key={stage}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <h3>{stage}</h3>
                {i < project.architecture.length - 1 && <ArrowUpRight size={18} />}
              </div>
            ))}
          </div>
        </section>
        <section className="reveal">
          <span className="eyebrow">04 / IMPLEMENTATION</span>
          <h2>From concept to code.</h2>
          <p>{project.implementation}</p>
        </section>
        <section className="reveal">
          <span className="eyebrow">05 / TECHNOLOGIES</span>
          <h2>The tools behind it.</h2>
          <div className="tags">
            {project.technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </section>
      </div>
      <Button asChild variant="portfolio">
        <Link to="/contact">
          Let’s talk about AI <ArrowUpRight />
        </Link>
      </Button>
    </main>
  );
}
