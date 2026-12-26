import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-cta">
        <div className="footer-cta-text">
          <h3>Ready to Drive Your <span className="text-red">Dream Car?</span></h3>
          <p>Book a free test drive today at our Surat showroom.</p>
        </div>
        <div className="footer-cta-btns">
          <Link to="/cars" className="btn-outline">Explore Cars</Link>
          <Link to="/contact" className="btn-red">Book a Test Drive</Link>
        </div>
      </div>

      <div className="footer-container">
        <div className="footer-col footer-brand">
          <Link to="/">
            <img
              src="/images/logo.png"
              alt="Premier Auto Motors"
              className="footer-logo"
            />
          </Link>
          <p className="footer-desc">
            Explore our premium collection of  new and used vehicles with trusted
            quality, easy finance options, and 24/7 customer support.
          </p>
          <div className="social-links">
            <a href="#facebook" className="social-icon">f</a>
            <a href="#instagram" className="social-icon">in</a>
            <a href="#youtube" className="social-icon">▶</a>
            <a href="#twitter" className="social-icon">X</a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <Link to="/">› Home</Link>
          <Link to="/cars">› Inventory</Link>
          <Link to="/finance">› Finance</Link>
          <Link to="/services">› Services</Link>
          <Link to="/about">› About Us</Link>
          <Link to="/contact">› Contact</Link>
        </div>

        <div className="footer-col">
          <h4>Our Services</h4>
          <Link to="/cars">› New Cars</Link>
          <Link to="/cars">› Used Cars</Link>
          <Link to="/finance">› Car Loan & EMI</Link>
          <Link to="/services">› Car Maintenance</Link>
          <Link to="/contact">› Book a Test Drive</Link>
        </div>

        <div className="footer-col footer-contact">
          <h4>Contact Info</h4>
          <div className="contact-row">
            <span className="contact-badge">📍</span>
            <span>Dumas Road, Surat, Gujarat</span>
          </div>
          <div className="contact-row">
            <span className="contact-badge">📞</span>
            <span>+91 9023157913</span>
          </div>
          <div className="contact-row">
            <span className="contact-badge">✉️</span>
            <span>gaurangkalsariya02@gmail.com</span>
          </div>
          <div className="contact-row">
            <span className="contact-badge">🕒</span>
            <span>Mon - Sat: 9:30 AM - 8:00 PM</span>
          </div>

          <div className="newsletter-box">
            <input type="email" placeholder="Enter your email" />
            <button type="button" className="btn-red">Go</button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Premier Auto Motors. All Rights Reserved.</p>
        <div className="footer-legal">
          <Link to="/about">Privacy Policy</Link>
          <Link to="/about">Terms & Conditions</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;