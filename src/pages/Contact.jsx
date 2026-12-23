import React from "react";
import "./Contact.css";
import { GrLocation } from "react-icons/gr";
import { IoCallSharp } from "react-icons/io5";
import { TfiEmail } from "react-icons/tfi";

function Contact() {
  return (
    <div className="contact-page">
      <div className="contact-hero">
        <div className="contact-hero-text">
          <h1>
            Contact <span>Us</span>
          </h1>
          <p>Get in touch with us for any inquiries or assistance.</p>
          <div className="hero-line"></div>
        </div>
      </div>

      <div className="contact-cards">
        <div className="info-card">
          <div className="info-badge"><GrLocation size={96} /></div>
          <div>
            <h3>Our Location</h3>
            <p>Dumas Road, Surat, Gujarat</p>
          </div>
        </div>

        <div className="info-card">
          <div className="info-badge"><IoCallSharp size={96} /></div>
          <div>
            <h3>Call Us</h3>
            <p>+91 98765 43210</p>
          </div>
        </div>

        <div className="info-card">
          <div className="info-badge"><TfiEmail size={96} /></div>
          <div>
            <h3>Email Us</h3>
            <p>info@premierautomotors.com</p>
          </div>
        </div>
      </div>

      <div className="contact-main">
        <form className="contact-form-card">
          <h2>Send Us a Message</h2>
          <p className="form-subtitle">
            We'd love to hear from you. Fill out the form below.
          </p>

          <div className="form-row">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
          </div>

          <select required defaultValue="">
            <option value="" disabled>
              Select Service
            </option>
            <option value="new-car">Buy a New Car</option>
            <option value="used-car">Buy a Used Car</option>
            <option value="finance">Car Finance</option>
            <option value="service">Car Service</option>
            <option value="test-drive">Book a Test Drive</option>
          </select>

          <textarea rows="5" placeholder="Your Message" required></textarea>

          <button type="submit" className="send-btn">
            Send Message
          </button>
        </form>

        <div className="contact-car-image">
          <img src="/images/home1.jpg" alt="Red Sports Car" />
        </div>
      </div>

      <div className="contact-map-card">
        <div className="map-left">
          <h2>Find Us on Map</h2>
          <p>Visit our showroom at the location given.</p>
          <a
            href="https://maps.google.com/?q=Dumas+Road,+Surat,+Gujarat"
            target="_blank"
            rel="noreferrer"
            className="map-btn"
          >
            Get Directions
          </a>
        </div>

        <div className="map-right">
          <iframe
            src="https://maps.google.com/maps?q=Dumas%20Road,%20Surat,%20Gujarat&t=&z=13&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="190"
            style={{ border: 0 }}
            loading="lazy"
            title="Premier Auto Motors Location"
          ></iframe>
        </div>
      </div>
    </div>
  );
}

export default Contact;