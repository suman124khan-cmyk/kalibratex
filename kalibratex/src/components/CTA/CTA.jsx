import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./CTA.css";

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cta-inner > *", {
        scrollTrigger: { trigger: ".cta-inner", start: "top 80%" },
        y: 40, opacity: 0, duration: 0.8, stagger: 0.15, ease: "power3.out",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className="cta-section" ref={ref}>
      <div className="container">
        <div className="cta-inner">
          <div className="cta-orb cta-orb-1" />
          <div className="cta-orb cta-orb-2" />
          <div className="chip" style={{ borderColor: "rgba(255,214,0,0.3)", color: "#FFD600", background: "rgba(255,214,0,0.06)" }}>
            Let's Build Together
          </div>
          <h2 className="cta-heading">
            Ready to Transform<br />
            <span className="gradient-text-warm">Your Brand?</span>
          </h2>
          <p className="cta-sub">
            Tell us about your project. We'll get back to you within 24 hours
            with ideas, timeline, and a custom quote.
          </p>
          <div className="cta-buttons">
            <Link to="/contact" className="btn btn-primary cta-btn-main">
              Start Your Project
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </Link>
            <a href="mailto:hello@kalibratex.com" className="btn btn-ghost">hello@kalibratex.com</a>
          </div>
        </div>
      </div>
    </section>
  );
}
