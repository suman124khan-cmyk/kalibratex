import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./PortfolioPreview.css";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { title: "Embroidery Work",      category: "Embroidery",   tag: "Brand",   color: "#FF003C", image: "/images/project1.jpg" },
  { title: "Screen Printing",      category: "Printing",     tag: "Print",   color: "#00F5FF", image: "/images/project2.jpg" },
  { title: "Logo Design",          category: "Branding",     tag: "Identity",color: "#B400FF", image: "/images/project3.jpg" },
  { title: "Digital Campaign",     category: "Marketing",    tag: "Digital", color: "#FFD600", image: "/images/project4.jpg" },
  { title: "UI/UX Redesign",       category: "Design",       tag: "UI/UX",   color: "#00FF94", image: "/images/project5.jpg" },
  { title: "Packaging Design",     category: "Print",        tag: "Package", color: "#FF6B00", image: "/images/project6.jpg" },
];

const filters = ["All", "Brand", "Print", "Identity", "Digital", "UI/UX", "Package"];

export default function PortfolioPreview() {
  const sectionRef  = useRef(null);
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? projects : projects.filter(p => p.tag === active);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".portfolio-chip, .portfolio-title, .portfolio-sub", {
        scrollTrigger: { trigger: ".portfolio-header", start: "top 80%" },
        y: 40, opacity: 0, duration: 0.8, stagger: 0.15, ease: "power3.out",
      });
      gsap.from(".portfolio-filters", {
        scrollTrigger: { trigger: ".portfolio-filters", start: "top 85%" },
        y: 20, opacity: 0, duration: 0.6, ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    gsap.from(".portfolio-card", {
      y: 50, opacity: 0, duration: 0.7, stagger: 0.1, ease: "power3.out",
    });
  }, [active]);

  return (
    <section className="portfolio-section" ref={sectionRef} id="portfolio">
      <div className="container">

        <div className="portfolio-header section-header">
          <div className="chip portfolio-chip">Our Work</div>
          <h2 className="section-title portfolio-title">
            Projects That <span className="gradient-text-warm">Speak</span>
          </h2>
          <p className="section-subtitle portfolio-sub">
            A glimpse into our creative universe — each project a story told through design.
          </p>
        </div>

        {/* Filters */}
        <div className="portfolio-filters">
          {filters.map(f => (
            <button
              key={f}
              className={`filter-btn ${active === f ? "active" : ""}`}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="portfolio-grid">
          {filtered.map((p, i) => (
            <div key={i} className="portfolio-card">
              <div className="card-img-wrap">
                <img
                  src={p.image}
                  alt={p.title}
                  onError={e => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }}
                />
                <div className="card-img-fallback" style={{ background: `linear-gradient(135deg, ${p.color}22, ${p.color}08)` }}>
                  <span style={{ color: p.color, fontSize: "3rem" }}>✦</span>
                </div>
                <div className="card-overlay" style={{ "--pc": p.color }}>
                  <span className="overlay-tag" style={{ background: `${p.color}20`, color: p.color, borderColor: `${p.color}40` }}>
                    {p.category}
                  </span>
                  <h3>{p.title}</h3>
                  <button className="overlay-view-btn" style={{ borderColor: p.color, color: p.color }}>
                    View Project
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  </button>
                </div>
              </div>
              <div className="card-info">
                <span className="card-tag" style={{ color: p.color }}>{p.tag}</span>
                <h3 className="card-name">{p.title}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="portfolio-cta-row">
          <a href="#contact" className="btn btn-outline">View All Projects</a>
        </div>
      </div>
    </section>
  );
}
