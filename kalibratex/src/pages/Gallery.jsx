import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { projects, tags } from "../data/projects";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import "./Gallery.css";



export default function Gallery() {
  const [active, setActive] = useState("All");
  const headerRef = useRef(null);

  const filtered = active === "All" ? projects : projects.filter(p => p.tag === active);

  useEffect(() => {
    window.scrollTo(0, 0);
    gsap.from(".gallery-hero-content > *", {
      y: 40, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power3.out", delay: 0.2,
    });
  }, []);

  useEffect(() => {
    gsap.from(".gallery-card", {
      y: 50, opacity: 0, duration: 0.6, stagger: 0.07, ease: "power3.out",
    });
  }, [active]);

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="gallery-hero" ref={headerRef}>
        <div className="gallery-orb gallery-orb-1" />
        <div className="gallery-orb gallery-orb-2" />
        <div className="gallery-grid-bg" />
        <div className="container gallery-hero-content">
          <div className="chip" style={{ borderColor: "rgba(180,0,255,0.3)", color: "#B400FF", background: "rgba(180,0,255,0.06)" }}>
            Our Portfolio
          </div>
          <h1 className="gallery-hero-title">
            All <span className="gradient-text">Creative Work</span>
          </h1>
          <p className="gallery-hero-sub">
            Every project tells a story. Browse our complete body of work — from brand identities
            to motion graphics, UI/UX to packaging.
          </p>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="gallery-section">
        <div className="container">

          {/* Filters */}
          <div className="gallery-filters">
            {tags.map(t => (
              <button
                key={t}
                className={`filter-btn ${active === t ? "active" : ""}`}
                onClick={() => setActive(t)}
              >
                {t}
                {active === t && <span className="filter-count">{filtered.length}</span>}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="gallery-grid">
            {filtered.map((p, i) => (
              <Link to={`/portfolio/${p.id}`} key={p.id} className="gallery-card" style={{ "--pc": p.color }}>
                <div className="gallery-card-img">
                  <img
                    src={p.image}
                    alt={p.title}
                    onError={e => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }}
                  />
                  <div className="gallery-card-fallback" style={{ background: `linear-gradient(135deg,${p.color}20,${p.color}06)` }}>
                    <span style={{ color: p.color, fontSize: "2.5rem" }}>✦</span>
                  </div>
                  <div className="gallery-card-overlay">
                    <span className="gallery-view-btn" style={{ borderColor: p.color, color: p.color }}>
                      View Project
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                      </svg>
                    </span>
                  </div>
                </div>
                <div className="gallery-card-info">
                  <div className="gallery-card-meta">
                    <span className="gallery-card-tag" style={{ color: p.color }}>{p.category}</span>
                    <span className="gallery-card-year">{p.year}</span>
                  </div>
                  <h3 className="gallery-card-title">{p.title}</h3>
                  <p className="gallery-card-client">{p.client}</p>
                </div>
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="gallery-bottom-cta">
            <p>Don't see what you need?</p>
            <Link to="/#contact" className="btn btn-primary">
              Discuss a Custom Project
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
