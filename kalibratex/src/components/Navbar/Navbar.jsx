import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Navbar.css";

const links = [
  { label: "Home",      href: "/",        type: "route" },
  { label: "Services",  href: "#services", type: "hash" },
  { label: "Portfolio", href: "#portfolio",type: "hash" },
  { label: "Pricing",   href: "#pricing",  type: "hash" },
  { label: "About",     href: "#about",    type: "hash" },
  { label: "Contact",   href: "/contact",  type: "route" },
];

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [active,    setActive]    = useState("Home");
  const navigate  = useNavigate();
  const location  = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleLink = (link) => {
    setMenuOpen(false);
    setActive(link.label);
    if (link.type === "route") {
      navigate(link.href);
    } else {
      // If not on home page, go home first then scroll
      if (location.pathname !== "/") {
        navigate("/");
        setTimeout(() => {
          const el = document.querySelector(link.href);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }, 300);
      } else {
        const el = document.querySelector(link.href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-wrapper">

        {/* Logo */}
        <Link to="/" className="logo" onClick={() => { setActive("Home"); setMenuOpen(false); }}>
          <span className="logo-icon">K</span>
          <span className="logo-text">ALIBRATE<span>X</span></span>
        </Link>

        {/* Desktop links */}
        <ul className="nav-links">
          {links.map(l => (
            <li key={l.label}>
              <button
                className={`nav-link-btn ${active === l.label ? "active" : ""}`}
                onClick={() => handleLink(l)}
              >
                {l.label}
                <span className="link-dot" />
              </button>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="nav-right">
          <button className="btn btn-primary nav-cta" onClick={() => handleLink({ label:"Contact", href:"/contact", type:"route" })}>
            Get a Quote
          </button>
          <button
            className={`hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(p => !p)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      {menuOpen && <div className="mobile-overlay" onClick={() => setMenuOpen(false)} />}

      {/* Mobile menu */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <div className="mobile-menu-inner">
          {links.map(l => (
            <button
              key={l.label}
              className={`mobile-nav-btn ${active === l.label ? "active" : ""}`}
              onClick={() => handleLink(l)}
            >
              {l.label}
            </button>
          ))}
          <button
            className="btn btn-primary mobile-cta"
            onClick={() => handleLink({ label:"Contact", href:"/contact", type:"route" })}
          >
            Get a Quote
          </button>
        </div>
      </div>
    </nav>
  );
}
