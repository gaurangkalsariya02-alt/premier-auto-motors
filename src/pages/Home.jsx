import React from "react";
import { Link } from "react-router-dom";
import { SlCalender } from "react-icons/sl";
import { FaCar } from "react-icons/fa";
import { MdHighQuality } from "react-icons/md";
import { FaSearch } from "react-icons/fa";
import { FaStarHalfAlt } from "react-icons/fa";
import { LiaWolfPackBattalion } from "react-icons/lia";
import { FcOnlineSupport } from "react-icons/fc";
import { TbReceiptRupeeFilled } from "react-icons/tb";






function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-overlay">
          <div className="hero-content">
            <p className="hero-tag">
              <span className="red-line"></span> PREMIUM CAR DEALERSHIP
            </p>
            <h1>
              DRIVE YOUR <br />
              <span className="text-red">DREAM</span> CAR
            </h1>
            <p className="hero-desc">
              Explore our premium collection of vehicles and<br></br>find the perfect car
              that matches your lifestyle.
            </p>

            <div className="hero-buttons">
              <Link to="/cars" className="btn-red">
                View Inventory →
              </Link>
              <Link to="/contact" className="btn-outline">
                Book a Test Drive <SlCalender />

              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="search-section">
        <div className="search-card">
          <div className="search-tabs">
            <button className="tab-btn active-tab"><FaCar />
  All Vehicles</button>
            <button className="tab-btn"><FaStarHalfAlt /> New Cars</button>
            <button className="tab-btn"><LiaWolfPackBattalion /> Used Cars</button>
          </div>

          <div className="search-form">
            <div className="form-group">
              <label>Make</label>
              <select>
                <option>Select Make</option>
                <option>BMW</option>
                <option>Mercedes-Benz</option>
                <option>Audi</option>
                <option>Toyota</option>
                <option>Lexus</option>
                <option>Porsche</option>
              </select>
            </div>

            <div className="form-group">
              <label>Model</label>
              <select>
                <option>Select Model</option>
                <option>5 Series</option>
                <option>C-Class</option>
                <option>A6</option>
              </select>
            </div>

            <div className="form-group">
              <label>Year</label>
              <div className="dual-input">
                <input type="text" placeholder="Min Year" />
                <span>-</span>
                <input type="text" placeholder="Max Year" />
              </div>
            </div>

            <div className="form-group">
              <label>Price Range</label>
              <div className="dual-input">
                <input type="text" placeholder="Min Price" />
                <span>-</span>
                <input type="text" placeholder="Max Price" />
              </div>
            </div>

            <Link to="/cars" className="btn-red search-btn">
              <FaSearch />
               Search Vehicles
            </Link>
          </div>

          <div className="stats-row">
            <div className="stat-item">
              <span className="stat-icon red-icon"><FaCar />
</span>
              <div>
                <h4>200+</h4>
                <p>Premium Vehicles</p>
              </div>
            </div>

            <div className="stat-item">
              <span className="stat-icon"><MdHighQuality /></span>
              <div>
                <h4>100%</h4>
                <p>Quality Guaranteed</p>
              </div>
            </div>

            <div className="stat-item">
              <span className="stat-icon red-icon"><FcOnlineSupport /></span>
              <div>
                <h4>24/7</h4>
                <p>Customer Support</p>
              </div>
            </div>

            <div className="stat-item">
              <span className="stat-icon red-icon"><TbReceiptRupeeFilled /></span>
              <div>
                <h4>Easy Finance</h4>
                <p>Flexible Options</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="brands-section">
        <div className="brands-bar">
          <span className="arrow">&lt;</span>

          <div className="brand-item">
            <img src="/images/bmw.png" alt="BMW" className="brand-logo" />
            <span>BMW</span>
          </div>

          <div className="brand-item">
            <img src="/images/mercedes.png" alt="Mercedes-Benz" className="brand-logo" />
            <span>Mercedes-Benz</span>
          </div>

          <div className="brand-item">
            <img src="/images/audi.png" alt="Audi" className="brand-logo" />
            <span className="brand-red">Audi</span>
          </div>

          <div className="brand-item">
            <img src="/images/toyota.png" alt="Toyota" className="brand-logo" />
            <span className="brand-red">TOYOTA</span>
          </div>

          <div className="brand-item">
            <img src="/images/lexus.png" alt="Lexus" className="brand-logo" />
            <span>LEXUS</span>
          </div>

          <div className="brand-item">
            <img src="/images/porsche.png" alt="Porsche" className="brand-logo" />
            <span>PORSCHE</span>
          </div>

          <span className="arrow">&gt;</span>
        </div>
      </section>
    </div>
  );
}

export default Home;