import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Services.css";

gsap.registerPlugin(ScrollTrigger);

const services = [
  { icon: "✦", title: "Brand Identity",     desc: "Logos, visual systems, and complete brand strategy that make you unforgettable.", color: "#FF003C", glow: "rgba(255,0,60,0.15)" },
  { icon: "◈", title: "UI/UX Design",       desc: "Pixel-perfect interfaces and user experiences that convert visitors into customers.", color: "#00F5FF", glow: "rgba(0,245,255,0.12)" },
  { icon: "⬡", title: "Motion & Animation", desc: "Cinematic motion graphics and animations that bring your brand story to life.", color: "#B400FF", glow: "rgba(180,0,255,0.15)" },
  { icon: "◎", title: "Web Development",    desc: "High-performance websites and apps built with modern technologies that scale.", color: "#FFD600", glow: "rgba(255,214,0,0.12)" },
  { icon: "⟡", title: "Social Media",       desc: "Scroll-stopping visuals and content strategies crafted for every platform.", color: "#00FF94", glow: "rgba(0,255,148,0.12)" },
  { icon: "◇", title: "Print & Packaging",  desc: "Tangible design experiences that stand out on shelves and leave a lasting impression.", color: "#FF6B00", glow: "rgba(255,107,0,0.15)" },
];

export default function Services() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.from(".services-chip, .services-heading, .services-desc", {
        scrollTrigger: { trigger: ".services-header", start: "top 80%" },
        y: 40, opacity: 0, duration: 0.8, stagger: 0.15, ease: "power3.out",
      });

      gsap.from(".service-card", {
        scrollTrigger: { trigger: ".services-grid", start: "top 80%" },
        y: 60, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power3.out",
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /* Mouse glow on each card */
  const handleMouseMove = (e, color) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--x", `${x}px`);
    card.style.setProperty("--y", `${y}px`);
    card.style.setProperty("--glow", color);
  };

  return (
    <section className="services-section" ref={sectionRef} id="services">
      <div className="container">

        <div className="services-header section-header">
          <div className="chip services-chip">Our Expertise</div>
          <h2 className="section-title services-heading">
            What We <span className="gradient-text">Create</span>
          </h2>
          <p className="section-subtitle services-desc">
            From concept to execution — we handle every touchpoint of your brand.
          </p>
        </div>

        <div className="services-grid">
          {services.map((s, i) => (
            <div
              key={i}
              className="service-card"
              onMouseMove={(e) => handleMouseMove(e, s.glow)}
              style={{ "--accent": s.color }}
            >
              <div className="card-glow" />
              <div className="card-icon" style={{ color: s.color, borderColor: `${s.color}30`, background: `${s.color}10` }}>
                {s.icon}
              </div>
              <h3 className="card-title">{s.title}</h3>
              <p className="card-desc">{s.desc}</p>
              <div className="card-arrow" style={{ color: s.color }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </div>
              <div className="card-number">0{i + 1}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
