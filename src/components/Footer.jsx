import React from "react";
import { Link } from "react-router-dom";
import { FaMapMarkerAlt } from "react-icons/fa";
import { MdOutlineAddIcCall } from "react-icons/md";
import { MdMarkEmailRead } from "react-icons/md";
import { FaClock } from "react-icons/fa";



function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col">
          <Link to="/">
            <img
              src="/images/logo.png"
              alt="Premier Auto Motors"
              className="footer-logo"
            />
          </Link>
          <p className="footer-desc">
            Explore our premium collection of new and used vehicles with trusted
            quality, easy finance options, and 24/7 customer support.
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/cars">Inventory</Link>
          <Link to="/finance">Finance</Link>
          <Link to="/services">Services</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-col">
          <h4>Our Services</h4>
          <Link to="/cars">New Cars</Link>
          <Link to="/cars">Used Cars</Link>
          <Link to="/finance">Car Loan & EMI</Link>
          <Link to="/services">Car Maintenance</Link>
          <Link to="/contact">Book a Test Drive</Link>
        </div>

        <div className="footer-col">
          <h4>Contact Info</h4>
          <p><FaMapMarkerAlt /> Dumas Road, Surat, Gujarat</p>
          <p><MdOutlineAddIcCall /> +91 98765 43210</p>
          <p><MdMarkEmailRead /> info@premierautomotors.com</p>
          <p><FaClock /> Mon - Sat: 9:30 AM - 8:00 PM</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Premier Auto Motors. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;