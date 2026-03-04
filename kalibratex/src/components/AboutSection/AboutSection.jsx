import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./AboutSection.css";

gsap.registerPlugin(ScrollTrigger);

const values = [
  { icon: "🎯", label: "Strategy First",   desc: "Every design decision is backed by purpose and data." },
  { icon: "✦",  label: "Bold Creativity",  desc: "We push boundaries to create work that truly stands out." },
  { icon: "⚡",  label: "Fast Delivery",   desc: "Premium quality without the long wait times." },
  { icon: "🔄",  label: "Collaborative",   desc: "Your vision + our expertise = extraordinary results." },
];

export default function AboutSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-left > *", {
        scrollTrigger: { trigger: ".about-left", start: "top 75%" },
        x: -50, opacity: 0, duration: 0.9, stagger: 0.15, ease: "power3.out",
      });
      gsap.from(".about-visual", {
        scrollTrigger: { trigger: ".about-visual", start: "top 75%" },
        x: 60, opacity: 0, duration: 1, ease: "power3.out",
      });
      gsap.from(".value-item", {
        scrollTrigger: { trigger: ".about-values", start: "top 80%" },
        y: 30, opacity: 0, duration: 0.7, stagger: 0.12, ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="about-section" ref={sectionRef} id="about">
      <div className="container">
        <div className="about-grid">

          {/* Left */}
          <div className="about-left">
            <div className="chip about-chip">Who We Are</div>
            <h2 className="section-title about-heading">
              We Build Brands<br />
              <span className="gradient-text">That Scale.</span>
            </h2>
            <p className="about-para">
              KalibrateX is a full-service creative agency blending strategy, design, 
              and technology to deliver experiences that drive measurable growth. 
              We work with ambitious brands ready to make their mark.
            </p>
            <p className="about-para">
              From startups to global enterprises, we have helped 150+ clients 
              craft identities, build digital products, and dominate their markets.
            </p>
            <div className="about-actions">
              <a href="/contact" className="btn btn-primary">Work With Us</a>
              <a href="#portfolio" className="btn btn-ghost">Our Story ↗</a>
            </div>
          </div>

          {/* Right visual */}
          <div className="about-visual">
            <div className="about-accent-top">Brand Design</div>
            <div className="main-card">
              <div className="visual-orb" />
              <div className="visual-stats-grid">
                {[["150+","Projects"],["8+","Years"],["40+","Clients"],["98%","Satisfaction"]].map(([v,l],i)=>(
                  <div key={i} className="visual-stat">
                    <span className="vstat-val">{v}</span>
                    <span className="vstat-label">{l}</span>
                  </div>
                ))}
              </div>
              <div className="visual-footer">
                <div className="visual-badge">
                  <span className="badge-dot" />
                  Currently accepting new projects
                </div>
              </div>
            </div>
            <div className="visual-tag-motion">Motion &amp; Web</div>
          </div>
        </div>

        {/* Values */}
        <div className="about-values">
          {values.map((v, i) => (
            <div key={i} className="value-item">
              <div className="value-icon">{v.icon}</div>
              <div>
                <h4 className="value-label">{v.label}</h4>
                <p className="value-desc">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
