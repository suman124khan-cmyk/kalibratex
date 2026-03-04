import { useEffect, useRef, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { gsap } from "gsap";
import { projects } from "../data/projects";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import "./ProjectDetail.css";

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find(p => p.id === id);
  const heroRef = useRef(null);

  const [form, setForm] = useState({ name: "", email: "", company: "", budget: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!project) return;
    gsap.from(".pd-hero-content > *", {
      y: 40, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power3.out", delay: 0.2,
    });
    gsap.from(".pd-info-card", {
      y: 30, opacity: 0, duration: 0.7, stagger: 0.1, ease: "power3.out", delay: 0.5,
    });
  }, [project]);

  if (!project) {
    return (
      <>
        <Navbar />
        <div className="pd-not-found">
          <h2>Project not found</h2>
          <Link to="/gallery" className="btn btn-primary">Back to Gallery</Link>
        </div>
        <Footer />
      </>
    );
  }

  const related = projects.filter(p => p.tag === project.tag && p.id !== project.id).slice(0, 3);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1500);
  };

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="pd-hero" ref={heroRef} style={{ "--pc": project.color }}>
        <div className="pd-hero-orb" style={{ background: `radial-gradient(circle,${project.color}20,transparent 70%)` }} />
        <div className="pd-grid-bg" />
        <div className="container pd-hero-content">
          {/* Breadcrumb */}
          <div className="pd-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/gallery">Portfolio</Link>
            <span>/</span>
            <span>{project.title}</span>
          </div>

          <div className="pd-hero-tag" style={{ color: project.color, borderColor: `${project.color}40`, background: `${project.color}10` }}>
            {project.category}
          </div>

          <h1 className="pd-hero-title">{project.title}</h1>
          <p className="pd-hero-desc">{project.description}</p>

          {/* Meta chips */}
          <div className="pd-meta-row">
            <div className="pd-meta-chip"><span>Client</span><strong>{project.client}</strong></div>
            <div className="pd-meta-chip"><span>Year</span><strong>{project.year}</strong></div>
            <div className="pd-meta-chip"><span>Services</span><strong>{project.services[0]}{project.services.length > 1 ? ` +${project.services.length - 1}` : ""}</strong></div>
          </div>
        </div>
      </section>

      {/* Main image */}
      <section className="pd-main-image">
        <div className="container">
          <div className="pd-image-wrap" style={{ borderColor: `${project.color}30` }}>
            <img
              src={project.image}
              alt={project.title}
              onError={e => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }}
            />
            <div className="pd-image-fallback" style={{ background: `linear-gradient(135deg,${project.color}18,${project.color}05)` }}>
              <span style={{ color: project.color, fontSize: "4rem" }}>✦</span>
              <p style={{ color: project.color, marginTop: 12, fontSize: "0.9rem", opacity: 0.7 }}>Project Preview</p>
            </div>
          </div>
        </div>
      </section>

      {/* Details grid */}
      <section className="pd-details">
        <div className="container">
          <div className="pd-details-grid">

            {/* Services */}
            <div className="pd-info-card">
              <h3>Services Provided</h3>
              <ul className="pd-services-list">
                {project.services.map((s, i) => (
                  <li key={i} style={{ "--pc": project.color }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            {/* Results */}
            <div className="pd-info-card">
              <h3>Results Achieved</h3>
              <ul className="pd-results-list">
                {project.results.map((r, i) => (
                  <li key={i}>
                    <span className="result-icon" style={{ background: `${project.color}15`, color: project.color }}>↗</span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            {/* Project info */}
            <div className="pd-info-card">
              <h3>Project Info</h3>
              <div className="pd-project-info">
                <div><span>Client</span><strong>{project.client}</strong></div>
                <div><span>Year</span><strong>{project.year}</strong></div>
                <div><span>Category</span><strong>{project.category}</strong></div>
                <div><span>Duration</span><strong>2–4 Weeks</strong></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section className="pd-form-section" id="inquire">
        <div className="container">
          <div className="pd-form-wrapper">
            <div className="pd-form-left">
              <div className="chip" style={{ borderColor: `${project.color}40`, color: project.color, background: `${project.color}08` }}>
                Start a Similar Project
              </div>
              <h2 className="pd-form-heading">
                Love this work?<br />
                <span style={{ color: project.color }}>Let's build yours.</span>
              </h2>
              <p className="pd-form-sub">
                Tell us about your project and we'll get back to you within 24 hours
                with a custom proposal.
              </p>
              <div className="pd-form-guarantees">
                {["Free consultation", "24h response time", "No commitment required"].map((g, i) => (
                  <div key={i} className="guarantee-item">
                    <span style={{ color: project.color }}>✓</span> {g}
                  </div>
                ))}
              </div>
            </div>

            <div className="pd-form-right">
              {submitted ? (
                <div className="pd-form-success">
                  <div className="success-icon" style={{ background: `${project.color}20`, color: project.color }}>✓</div>
                  <h3>Message Sent!</h3>
                  <p>We'll get back to you within 24 hours. We're excited to work with you!</p>
                  <button className="btn btn-primary" onClick={() => setSubmitted(false)}>
                    Send Another
                  </button>
                </div>
              ) : (
                <form className="pd-form" onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Your Name *</label>
                      <input
                        type="text" name="name" required
                        placeholder="John Doe"
                        value={form.name} onChange={handleChange}
                        style={{ "--focus": project.color }}
                      />
                    </div>
                    <div className="form-group">
                      <label>Email Address *</label>
                      <input
                        type="email" name="email" required
                        placeholder="john@company.com"
                        value={form.email} onChange={handleChange}
                        style={{ "--focus": project.color }}
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Company / Brand</label>
                      <input
                        type="text" name="company"
                        placeholder="Your Company"
                        value={form.company} onChange={handleChange}
                        style={{ "--focus": project.color }}
                      />
                    </div>
                    <div className="form-group">
                      <label>Budget Range</label>
                      <select
                        name="budget"
                        value={form.budget} onChange={handleChange}
                        style={{ "--focus": project.color }}
                      >
                        <option value="">Select budget</option>
                        <option value="50-75">$50 – $75 (Starter)</option>
                        <option value="75-150">$75 – $150 (Professional)</option>
                        <option value="150-500">$150 – $500 (Premium)</option>
                        <option value="500+">$500+ (Enterprise)</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Tell us about your project *</label>
                    <textarea
                      name="message" required rows={5}
                      placeholder={`I'm interested in a similar project to "${project.title}"...`}
                      value={form.message} onChange={handleChange}
                      style={{ "--focus": project.color }}
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary form-submit-btn"
                    style={{ background: `linear-gradient(135deg,${project.color},${project.color}bb)`, boxShadow: `0 8px 25px ${project.color}40` }}
                    disabled={loading}
                  >
                    {loading ? (
                      <><span className="spinner" /> Sending...</>
                    ) : (
                      <>Send Inquiry <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related projects */}
      {related.length > 0 && (
        <section className="pd-related">
          <div className="container">
            <div className="pd-related-header">
              <h2 className="section-title">Related <span className="gradient-text">Projects</span></h2>
            </div>
            <div className="pd-related-grid">
              {related.map(p => (
                <Link to={`/portfolio/${p.id}`} key={p.id} className="pd-related-card" style={{ "--pc": p.color }}>
                  <div className="pd-related-img">
                    <img src={p.image} alt={p.title}
                      onError={e => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }}
                    />
                    <div className="pd-related-fallback" style={{ background: `linear-gradient(135deg,${p.color}20,${p.color}05)` }}>
                      <span style={{ color: p.color, fontSize: "2rem" }}>✦</span>
                    </div>
                    <div className="pd-related-overlay">
                      <span style={{ color: p.color }}>View →</span>
                    </div>
                  </div>
                  <div className="pd-related-info">
                    <span style={{ color: p.color, fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>{p.category}</span>
                    <h4>{p.title}</h4>
                  </div>
                </Link>
              ))}
            </div>
            <div style={{ textAlign: "center", marginTop: 48 }}>
              <Link to="/gallery" className="btn btn-outline">View All Projects</Link>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </>
  );
}
