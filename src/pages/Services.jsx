import react from 'react';
import { Link } from 'react-router-dom';
import "./Services.css";

function Services() {
  return (
    <div className="services-page">
      <div className="services-header">
        <h1>Our Services</h1>
        <p>Complete care and support for your car</p>
      </div>

      <div className="services-grid">
        <div className="service-card">
          <h3>General servicing</h3>
          <p>Regular maintenance to keep your vehicle running smoothly.</p>
        </div>

        <div className="service-card">
          <h3>Engine repair</h3>
          <p>Full engine checking and repair work by our experienced technicians.</p>
         </div>

         <div className="service-card">
          <h3>AC service</h3>
          <p>car ac cooling check, gas refill,and cleaning for comfortable driving.</p>
        </div>

        <div className="service-card">
          <h3>car wash & polish</h3>
          <p>Interior cleaning and exterior wash, and body polish for a fresh look.</p>
        </div>

        <div className="service-card">
          <h3>Wheel alignment</h3>
          <p>Wheel balancing and alignment, and tyre checking for smooth and safe rides.</p>
        </div>

        <div className="service-card">
          <h3>Battery check</h3>
          <p>Battery testing, charging, and new battery replacement at fair prices.</p>
        </div>
      </div>

      <div className="service-cta-premium">
        <div className="service-cta-content">
          <span className="service-badge">PREMIER WORKSHOP</span>
          <h2>Need Car Services?</h2>
          <h3 className="service-subtext">Expert Care For Your Vehicle</h3>
          <p>
            Book your service slot at our Surat showroom today. From routine
            maintenance to diagnostics, our certified mechanics ensure peak performance.
          </p>

          <div className="service-features">
            <span className="feature-item">✓ Certified Technicians</span>
            <span className="feature-item">✓ Genuine Spare Parts</span>
            <span className="feature-item">✓ State-of-the-art Equipment</span>
          </div>

          <div className="service-actions">
            <Link to="/contact" className="service-btn-now">
              Book Service Now →
            </Link>
            <span className="service-phone">Call: +91 98765 43210</span>
          </div>
        </div>

        <div className="service-cta-image">
          <img src="/images/home7.jpg" alt="Car Service Workshop" />
        </div>
      </div>
    </div>
  );
}

export default Services;