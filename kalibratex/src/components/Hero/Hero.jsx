import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import "./Hero.css";

const STATS = [
  { end: 150, suffix: "+", label: "Projects Done" },
  { end: 8,   suffix: "+", label: "Years Experience" },
  { end: 98,  suffix: "%", label: "Client Satisfaction" },
  { end: 40,  suffix: "+", label: "Global Clients" },
];

export default function Hero() {
  const heroRef    = useRef(null);
  const cursorRef  = useRef(null);
  const orb1Ref    = useRef(null);
  const orb2Ref    = useRef(null);
  const [counts, setCounts] = useState(STATS.map(() => 0));

  /* ── Entrance timeline ── */
  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 });
    tl.from(".hero-chip",        { y: 24, opacity: 0, duration: 0.6, ease: "power3.out" })
      .from(".hero-title",       { y: 70, opacity: 0, duration: 1,   ease: "power3.out" }, "-=0.3")
      .from(".hero-title-gradient", { backgroundPositionX: "200%", duration: 1.5, ease: "power2.out" }, "-=0.6")
      .from(".hero-sub",         { y: 30, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.5")
      .from(".hero-buttons .btn",{ y: 20, opacity: 0, duration: 0.6, stagger: 0.15, ease: "back.out(1.5)" }, "-=0.4")
      .from(".hero-stat",        { y: 20, opacity: 0, duration: 0.5, stagger: 0.1,  ease: "power3.out" }, "-=0.3")
      .from(".hero-scroll-hint", { opacity: 0, duration: 0.5 }, "-=0.2")
      .from(".hero-marquee",     { opacity: 0, duration: 0.5 }, "-=0.3");

    /* counter animation using React state */
    const startCounters = () => {
      STATS.forEach((stat, i) => {
        const duration = 2000;
        const steps = 60;
        const increment = stat.end / steps;
        let current = 0;
        let step = 0;
        const timer = setInterval(() => {
          step++;
          current = Math.min(Math.round(increment * step), stat.end);
          setCounts(prev => {
            const next = [...prev];
            next[i] = current;
            return next;
          });
          if (step >= steps) clearInterval(timer);
        }, duration / steps);
      });
    };
    setTimeout(startCounters, 1000);

    /* floating orbs */
    gsap.to(orb1Ref.current, { y: -30, duration: 4, ease: "sine.inOut", yoyo: true, repeat: -1 });
    gsap.to(orb2Ref.current, { y:  25, duration: 5, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1 });
  }, []);

  /* ── Magnetic button effect ── */
  useEffect(() => {
    const btns = document.querySelectorAll(".hero-btn-main");
    const handlers = [];
    btns.forEach(btn => {
      const onMove = (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top  - r.height / 2;
        gsap.to(btn, { x: x * 0.25, y: y * 0.25, duration: 0.4, ease: "power2.out" });
      };
      const onLeave = () => gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1,0.5)" });
      btn.addEventListener("mousemove", onMove);
      btn.addEventListener("mouseleave", onLeave);
      handlers.push({ btn, onMove, onLeave });
    });
    return () => handlers.forEach(({ btn, onMove, onLeave }) => {
      btn.removeEventListener("mousemove", onMove);
      btn.removeEventListener("mouseleave", onLeave);
    });
  }, []);

  /* ── Magnetic cursor ── */
  useEffect(() => {
    const cursor = cursorRef.current;
    const move = (e) => {
      gsap.to(cursor, {
        x: e.clientX, y: e.clientY,
        duration: 0.6, ease: "power2.out",
      });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  /* ── Parallax on mouse ── */
  useEffect(() => {
    const hero = heroRef.current;
    const onMove = (e) => {
      const { innerWidth: W, innerHeight: H } = window;
      const x = (e.clientX / W - 0.5) * 30;
      const y = (e.clientY / H - 0.5) * 20;
      gsap.to(orb1Ref.current, { x: x * 1.2, y: y * 1.2, duration: 1.2, ease: "power2.out" });
      gsap.to(orb2Ref.current, { x: -x * 0.8, y: -y * 0.8, duration: 1.5, ease: "power2.out" });
    };
    hero.addEventListener("mousemove", onMove);
    return () => hero.removeEventListener("mousemove", onMove);
  }, []);

  const stats = [
    { value: "150+", label: "Projects Done" },
    { value: "8+",   label: "Years Experience" },
    { value: "98%",  label: "Client Satisfaction" },
    { value: "40+",  label: "Global Clients" },
  ];

  return (
    <section className="hero" ref={heroRef} id="home">

      {/* Custom cursor */}
      <div ref={cursorRef} className="hero-cursor" />

      {/* Orbs */}
      <div ref={orb1Ref} className="hero-orb hero-orb-1" />
      <div ref={orb2Ref} className="hero-orb hero-orb-2" />

      {/* Grid bg */}
      <div className="hero-grid" />

      <div className="container hero-content">

        {/* Chip */}
        <div className="hero-chip">
          <span className="chip-dot" />
          Available for new projects
        </div>

        {/* Title */}
        <h1 className="hero-title">
          We Craft Brands<br />
          <span className="hero-title-gradient">That Dominate.</span>
        </h1>

        {/* Subtitle */}
        <p className="hero-sub">
          Full-service creative agency specialising in brand identity,
          web design, motion &amp; digital experiences that leave a mark.
        </p>

        {/* Buttons */}
        <div className="hero-buttons">
          <a href="#portfolio" className="btn btn-primary hero-btn-main">
            View Our Work
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </a>
          <Link to="/contact" className="btn btn-ghost">Start a Project</Link>
        </div>

        {/* Stats */}
        <div className="hero-stats">
          {STATS.map((s, i) => (
            <div key={i} className="hero-stat">
              <span className="stat-value">{counts[i]}{s.suffix}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="hero-scroll-hint">
        <div className="scroll-line" />
        <span>Scroll</span>
      </div>

      {/* Marquee */}
      <div className="hero-marquee">
        <div className="marquee-track">
          {["Brand Identity", "UI/UX Design", "Motion Graphics", "Web Development", "Print & Packaging", "Social Media"].concat(
           ["Brand Identity", "UI/UX Design", "Motion Graphics", "Web Development", "Print & Packaging", "Social Media"]).map((t, i) => (
            <span key={i}>
              {t} <span className="marquee-dot">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
