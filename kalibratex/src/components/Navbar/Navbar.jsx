import { useEffect, useState, useRef } from "react";
import { gsap } from "gsap";
import "./Navbar.css";

const links = [
  { label: "Home",      href: "#home" },
  { label: "Services",  href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "About",     href: "#about" },
  { label: "Contact",   href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [active,   setActive]     = useState("Home");
  const navRef  = useRef(null);
  const menuRef = useRef(null);

  /* scroll effect */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* entrance animation */
  useEffect(() => {
    gsap.from(navRef.current, {
      y: -80, opacity: 0, duration: 1, ease: "power3.out", delay: 0.2,
    });
  }, []);

  /* mobile menu animation */
  useEffect(() => {
    if (!menuRef.current) return;
    if (menuOpen) {
      gsap.fromTo(menuRef.current,
        { opacity: 0, y: -20, display: "flex" },
        { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }
      );
    } else {
      gsap.to(menuRef.current, {
        opacity: 0, y: -10, duration: 0.25, ease: "power2.in",
        onComplete: () => { if (menuRef.current) menuRef.current.style.display = "none"; }
      });
    }
  }, [menuOpen]);

  return (
    <nav ref={navRef} className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-wrapper">

        {/* Logo */}
        <a href="#home" className="logo">
          <span className="logo-icon">K</span>
          <span className="logo-text">ALIBRATE<span>X</span></span>
        </a>

        {/* Desktop links */}
        <ul className="nav-links">
          {links.map(l => (
            <li key={l.label}>
              <a
                href={l.href}
                className={active === l.label ? "active" : ""}
                onClick={() => setActive(l.label)}
              >
                {l.label}
                <span className="link-dot" />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="nav-right">
          <a href="#contact" className="btn btn-primary nav-cta">Get a Quote</a>
          <button
            className={`hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(p => !p)}
            aria-label="Menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div ref={menuRef} className="mobile-menu" style={{ display: "none" }}>
        {links.map(l => (
          <a
            key={l.label}
            href={l.href}
            onClick={() => { setActive(l.label); setMenuOpen(false); }}
            className={active === l.label ? "active" : ""}
          >
            {l.label}
          </a>
        ))}
        <a href="#contact" className="btn btn-primary" style={{ marginTop: "10px" }}>
          Get a Quote
        </a>
      </div>
    </nav>
  );
}
