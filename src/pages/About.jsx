import react from 'react';
import "./About.css";

function About() {
  return (
    <div className="about-page">
      <div className="about-header">
        <h1>About Us</h1>
        <p>Trusted car showroom in surat</p>
      </div>

      <div className="about-box">
        <div className="about-image">
          <img src="/images/home8.jpg" alt="premier auto motors showroom"  />
        </div>

        <div className="about-text">
          <h2>Our Story</h2>
          <p>premier auto motors is surat trusted destination for premium vehicles.</p>
          <p>We offer a wide collection of new and certified used cars, simple
            finance options, and reliable car servicing under one roof.</p>
          <p>With focus on quality, fair prices, and customer trust, we help you
            find the right car for your family and lifestyle.
          </p>
      </div>
      </div>
<div className="about-stats">
        <div className="stat-card">
          <h3>500+</h3>
          <p>Cars Sold</p>
        </div>

        <div className="stat-card">
          <h3>10+</h3>
          <p>Years Experience</p>
        </div>

        <div className="stat-card">
          <h3>1000+</h3>
          <p>Happy Customers</p>
        </div>
      </div>
    </div>
  );
}

export default About;