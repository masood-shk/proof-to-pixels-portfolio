import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, ArrowUp, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
const navigation = [
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/skills", label: "Skills" },
  { to: "/experience", label: "Experience" },
] as const;
export function PortfolioHeader() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  return (
    <header className="site-header">
      <Link to="/" className="wordmark" aria-label="Masood home">
        ms<span>.</span>
      </Link>
      <nav className={`main-navigation ${open ? "is-open" : ""}`} aria-label="Main navigation">
        {navigation.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={pathname.startsWith(item.to) ? "nav-link active" : "nav-link"}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="header-right">
        <Button variant="quiet" asChild className="header-connect">
          <Link to="/contact">
            Let’s talk <ArrowUpRight />
          </Link>
        </Button>
        <Button
          variant="quiet"
          size="icon"
          className="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>
    </header>
  );
}
export function PortfolioFooter() {
  return (
    <footer className="site-footer">
      <Link to="/" className="footer-name">
        MASOOD<span>.</span>
      </Link>
      <span>Thoughtfully built. Constantly evolving.</span>
      <Button
        variant="quiet"
        size="icon"
        title="Back to top"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ArrowUp />
      </Button>
      <small>© {new Date().getFullYear()} Masood Shaik</small>
    </footer>
  );
}
export function MotionObserver() {
  const { pathname } = useLocation();
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.07 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}
