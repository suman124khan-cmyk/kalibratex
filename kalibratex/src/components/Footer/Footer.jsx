import { Link } from "react-router-dom";
import "./Footer.css";

const links = {
  Services:  ["Brand Identity", "UI/UX Design", "Motion Graphics", "Web Development", "Print & Packaging"],
  Company:   ["About Us", "Our Work", "Careers", "Blog", "Contact"],
  Connect:   ["Instagram", "Behance", "LinkedIn", "Dribbble", "Twitter"],
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top divider" />
      <div className="container">
        <div className="footer-grid">

          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="footer-logo-icon">K</span>
              <span className="footer-logo-text">ALIBRATE<span>X</span></span>
            </Link>
            <p className="footer-tagline">
              Full-service creative agency crafting brands that dominate their markets.
            </p>
            <div className="footer-contact-info">
              <a href="mailto:hello@kalibratex.com">hello@kalibratex.com</a>
              <a href="tel:+92300000000">+92 300 000 0000</a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading} className="footer-col">
              <h4 className="footer-col-title">{heading}</h4>
              <ul>
                {items.map(item => (
                  <li key={item}>
                    {item === "Contact" ? (
                      <Link to="/contact">{item}</Link>
                    ) : item === "Our Work" ? (
                      <Link to="/gallery">{item}</Link>
                    ) : (
                      <a href="#">{item}</a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} KalibrateX. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
