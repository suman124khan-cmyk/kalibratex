import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import "./Contact.css";

gsap.registerPlugin(ScrollTrigger);

const services = [
  "Brand Identity", "Logo Design", "UI/UX Design",
  "Web Development", "Motion Graphics", "Social Media Kit",
  "Print & Packaging", "Digital Marketing", "Other"
];

const contactInfo = [
  { icon: "✉", label: "Email Us",    value: "hello@kalibratex.com",  link: "mailto:hello@kalibratex.com" },
  { icon: "📞", label: "Call Us",    value: "+92 300 000 0000",       link: "tel:+923000000000" },
  { icon: "📍", label: "Location",   value: "Karachi, Pakistan",      link: "#" },
  { icon: "⏰", label: "Work Hours", value: "Mon–Fri, 9am – 6pm PKT", link: "#" },
];

export default function Contact() {
  const pageRef   = useRef(null);
  const [form, setForm]         = useState({ name:"", email:"", company:"", phone:"", service:"", budget:"", message:"" });
  const [selected, setSelected] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]   = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const ctx = gsap.context(() => {
      gsap.from(".contact-hero-content > *", {
        y: 50, opacity: 0, duration: 0.9, stagger: 0.13, ease: "power3.out", delay: 0.2,
      });
      gsap.from(".contact-info-card", {
        scrollTrigger: { trigger: ".contact-info-grid", start: "top 80%" },
        y: 40, opacity: 0, duration: 0.7, stagger: 0.12, ease: "power3.out",
      });
      gsap.from(".contact-form-box", {
        scrollTrigger: { trigger: ".contact-form-box", start: "top 80%" },
        y: 50, opacity: 0, duration: 0.9, ease: "power3.out",
      });
      gsap.from(".faq-item", {
        scrollTrigger: { trigger: ".faq-section", start: "top 80%" },
        y: 30, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power3.out",
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const toggleService = (s) => {
    setSelected(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
  };

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1800);
  };

  const faqs = [
    { q: "How long does a logo project take?",        a: "Typically 5–14 days depending on the package. Starter: 7 days, Professional: 5 days, Premium: 3 days." },
    { q: "Do you offer revisions?",                   a: "Yes! Starter gets 2 rounds, Professional gets 5 rounds, and Premium gets unlimited revisions until you're 100% happy." },
    { q: "What files will I receive?",                a: "Depending on your package: PNG, JPG, SVG, PDF, and AI/EPS source files. Premium includes all formats." },
    { q: "Can I see work in progress?",               a: "Absolutely. We share concepts at every stage and keep you in the loop throughout the entire process." },
    { q: "Do you work with international clients?",   a: "Yes! We work with clients globally. Payments via bank transfer, PayPal, or Stripe." },
  ];

  return (
    <div ref={pageRef}>
      <Navbar />

      {/* Hero */}
      <section className="contact-hero">
        <div className="contact-hero-orb contact-orb-1" />
        <div className="contact-hero-orb contact-orb-2" />
        <div className="contact-grid-bg" />
        <div className="container contact-hero-content">
          <div className="chip" style={{ borderColor:"rgba(0,245,255,0.3)", color:"#00F5FF", background:"rgba(0,245,255,0.06)" }}>
            Get In Touch
          </div>
          <h1 className="contact-hero-title">
            Let's Build Something<br />
            <span className="gradient-text">Amazing Together.</span>
          </h1>
          <p className="contact-hero-sub">
            Have a project in mind? We'd love to hear about it.
            Drop us a message and we'll get back to you within 24 hours.
          </p>
          <div className="contact-hero-badges">
            <span className="hero-badge">⚡ 24h Response</span>
            <span className="hero-badge">✓ Free Consultation</span>
            <span className="hero-badge">🌍 Global Clients</span>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="contact-info-section">
        <div className="container">
          <div className="contact-info-grid">
            {contactInfo.map((c, i) => (
              <a key={i} href={c.link} className="contact-info-card">
                <div className="info-card-icon">{c.icon}</div>
                <div>
                  <div className="info-card-label">{c.label}</div>
                  <div className="info-card-value">{c.value}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Main Form */}
      <section className="contact-form-section">
        <div className="container">
          <div className="contact-form-layout">

            {/* Left — info */}
            <div className="contact-form-left">
              <div className="chip">Start a Project</div>
              <h2 className="contact-form-heading">
                Tell Us About<br />
                <span className="gradient-text-warm">Your Project</span>
              </h2>
              <p className="contact-form-desc">
                The more detail you share, the better we can tailor our proposal for you.
                All enquiries are responded to within 24 hours.
              </p>

              <div className="contact-left-stats">
                {[["150+","Happy Clients"],["98%","Satisfaction Rate"],["24h","Response Time"]].map(([v,l],i)=>(
                  <div key={i} className="contact-stat">
                    <span className="cstat-val">{v}</span>
                    <span className="cstat-label">{l}</span>
                  </div>
                ))}
              </div>

              <div className="contact-social-links">
                <p>Follow our work:</p>
                <div className="social-row">
                  {["Instagram","Behance","LinkedIn","Dribbble"].map(s=>(
                    <a key={s} href="#" className="social-link">{s}</a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — form */}
            <div className="contact-form-box">
              {submitted ? (
                <div className="contact-success">
                  <div className="success-checkmark">✓</div>
                  <h3>Message Received! 🎉</h3>
                  <p>Thank you for reaching out. We'll review your project and get back to you within 24 hours with a custom proposal.</p>
                  <div className="success-actions">
                    <button className="btn btn-primary" onClick={() => { setSubmitted(false); setSelected([]); setForm({ name:"",email:"",company:"",phone:"",service:"",budget:"",message:"" }); }}>
                      Send Another Message
                    </button>
                    <Link to="/" className="btn btn-ghost">Back to Home</Link>
                  </div>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-section-title">Personal Info</div>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label>Full Name *</label>
                      <input type="text" name="name" required placeholder="John Doe" value={form.name} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                      <label>Email Address *</label>
                      <input type="email" name="email" required placeholder="john@company.com" value={form.email} onChange={handleChange} />
                    </div>
                  </div>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label>Company / Brand</label>
                      <input type="text" name="company" placeholder="Your Company" value={form.company} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                      <label>Phone Number</label>
                      <input type="tel" name="phone" placeholder="+92 300 000 0000" value={form.phone} onChange={handleChange} />
                    </div>
                  </div>

                  <div className="form-section-title">Project Details</div>

                  {/* Service selector */}
                  <div className="form-group">
                    <label>Services Needed (select all that apply)</label>
                    <div className="service-chips">
                      {services.map(s => (
                        <button
                          key={s} type="button"
                          className={`service-chip ${selected.includes(s) ? "selected" : ""}`}
                          onClick={() => toggleService(s)}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-row-2">
                    <div className="form-group">
                      <label>Budget Range *</label>
                      <select name="budget" required value={form.budget} onChange={handleChange}>
                        <option value="">Select your budget</option>
                        <option value="under-50">Under $50</option>
                        <option value="50-75">$50 – $75 (Starter)</option>
                        <option value="75-150">$75 – $150 (Professional)</option>
                        <option value="150-500">$150 – $500 (Premium)</option>
                        <option value="500-1000">$500 – $1,000</option>
                        <option value="1000+">$1,000+ (Enterprise)</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Timeline</label>
                      <select name="timeline" onChange={handleChange}>
                        <option value="">When do you need it?</option>
                        <option value="asap">ASAP (Rush)</option>
                        <option value="1-2weeks">1–2 Weeks</option>
                        <option value="1month">Within 1 Month</option>
                        <option value="flexible">Flexible</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Tell us about your project *</label>
                    <textarea
                      name="message" required rows={5}
                      placeholder="Describe your project, goals, target audience, any inspiration or references you have in mind..."
                      value={form.message} onChange={handleChange}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary contact-submit-btn" disabled={loading}>
                    {loading
                      ? <><span className="btn-spinner" /> Sending Your Message...</>
                      : <>Send Message <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></>
                    }
                  </button>

                  <p className="form-privacy-note">
                    🔒 Your information is safe with us. We never share your data with third parties.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq-section">
        <div className="container">
          <div className="section-header">
            <div className="chip" style={{ borderColor:"rgba(255,214,0,0.3)", color:"#FFD600", background:"rgba(255,214,0,0.06)" }}>FAQ</div>
            <h2 className="section-title">Frequently Asked <span className="gradient-text">Questions</span></h2>
          </div>
          <div className="faq-grid">
            {faqs.map((f, i) => (
              <div key={i} className="faq-item">
                <div className="faq-q">
                  <span className="faq-num">0{i+1}</span>
                  {f.q}
                </div>
                <p className="faq-a">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
