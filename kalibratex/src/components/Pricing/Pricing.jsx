import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Pricing.css";

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    name: "Starter",
    price: 50,
    color: "#00F5FF",
    glow: "rgba(0,245,255,0.12)",
    badge: null,
    tagline: "Perfect for new businesses",
    features: [
      "1 Logo Concept",
      "2 Revision Rounds",
      "PNG & JPG Files",
      "Basic Color Palette",
      "7-Day Delivery",
      "Email Support",
    ],
    cta: "Get Started",
  },
  {
    name: "Professional",
    price: 75,
    color: "#FF003C",
    glow: "rgba(255,0,60,0.18)",
    badge: "Most Popular",
    tagline: "Best for growing brands",
    features: [
      "3 Logo Concepts",
      "5 Revision Rounds",
      "PNG, JPG, SVG & PDF Files",
      "Full Color Palette",
      "Brand Guidelines (Basic)",
      "Social Media Kit",
      "5-Day Delivery",
      "Priority Support",
    ],
    cta: "Get Started",
  },
  {
    name: "Premium",
    price: 150,
    color: "#B400FF",
    glow: "rgba(180,0,255,0.15)",
    badge: "Best Value",
    tagline: "Complete brand identity",
    features: [
      "5 Logo Concepts",
      "Unlimited Revisions",
      "All File Formats (AI, EPS, SVG, PDF, PNG)",
      "Full Brand Identity Guide",
      "Business Card Design",
      "Letterhead & Envelope",
      "Social Media Profile Kit",
      "3-Day Express Delivery",
      "Dedicated Account Manager",
      "Source Files Included",
    ],
    cta: "Get Started",
  },
];

export default function Pricing() {
  const sectionRef = useRef(null);
  const [billing, setBilling] = useState("one-time");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".pricing-chip, .pricing-title, .pricing-sub, .billing-toggle", {
        scrollTrigger: { trigger: ".pricing-header", start: "top 80%" },
        y: 40, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power3.out",
      });
      gsap.from(".pricing-card", {
        scrollTrigger: { trigger: ".pricing-grid", start: "top 80%" },
        y: 60, opacity: 0, duration: 0.9, stagger: 0.15, ease: "power3.out",
      });
      gsap.from(".pricing-note", {
        scrollTrigger: { trigger: ".pricing-note", start: "top 90%" },
        y: 20, opacity: 0, duration: 0.6, ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="pricing-section" ref={sectionRef} id="pricing">
      <div className="pricing-bg-orb pricing-orb-1" />
      <div className="pricing-bg-orb pricing-orb-2" />

      <div className="container">
        <div className="pricing-header section-header">
          <div className="chip pricing-chip" style={{ borderColor: "rgba(255,214,0,0.3)", color: "#FFD600", background: "rgba(255,214,0,0.06)" }}>
            Transparent Pricing
          </div>
          <h2 className="section-title pricing-title">
            Logo Design <span className="gradient-text">Packages</span>
          </h2>
          <p className="section-subtitle pricing-sub">
            Professional logos crafted to make your brand unforgettable.
            No hidden fees — just results.
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="pricing-grid">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`pricing-card ${plan.badge === "Most Popular" ? "featured" : ""}`}
              style={{ "--pc": plan.color, "--glow": plan.glow }}
            >
              {plan.badge && (
                <div className="plan-badge" style={{ background: plan.color }}>
                  {plan.badge}
                </div>
              )}

              <div className="plan-top">
                <div className="plan-name" style={{ color: plan.color }}>{plan.name}</div>
                <div className="plan-tagline">{plan.tagline}</div>
                <div className="plan-price">
                  <span className="price-currency">$</span>
                  <span className="price-amount">{plan.price}</span>
                  <span className="price-period">/ project</span>
                </div>
              </div>

              <div className="plan-divider" style={{ background: `linear-gradient(90deg, transparent, ${plan.color}40, transparent)` }} />

              <ul className="plan-features">
                {plan.features.map((f, j) => (
                  <li key={j}>
                    <span className="feature-check" style={{ color: plan.color }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                to="/contact"
                className={`plan-btn ${plan.badge === "Most Popular" ? "plan-btn-featured" : "plan-btn-outline"}`}
                style={plan.badge === "Most Popular"
                  ? { background: `linear-gradient(135deg, ${plan.color}, #c0002a)`, boxShadow: `0 8px 25px ${plan.glow}` }
                  : { borderColor: `${plan.color}50`, color: plan.color }
                }
              >
                {plan.cta}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                </svg>
              </Link>

              {/* Hover glow */}
              <div className="card-hover-glow" />
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="pricing-note">
          <span className="note-icon">💬</span>
          Need something custom? &nbsp;
          <a href="#contact">Contact us</a> for a tailored quote — we work with every budget.
        </div>

      </div>
    </section>
  );
}
