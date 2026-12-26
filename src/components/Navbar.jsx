import React from "react";
import { Link } from "react-router-dom";
import { FaPhoneAlt } from "react-icons/fa";
import { SlCalender } from "react-icons/sl";



function Navbar() {
  return (
    <header className="navbar">
      <div className="logo">
        <Link to="/">
          <img
            src="/images/logo.png"
            alt="Premier Auto Motors"
            className="logo-img"
          />
        </Link>
      </div>

      <nav className="nav-links">
        <Link to="/" className="active">Home</Link>
        <Link to="/cars">Inventory</Link>
        <Link to="/finance">Finance</Link>
        <Link to="/services">Services</Link>
        <Link to="/about">About Us</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/admin">Admin</Link>
        <Link to="/login">Login</Link>
      </nav>

      <div className="nav-right">
        <span className="phone"><FaPhoneAlt />
             9023157913</span>
        <Link to="/contact" className="btn-red">
          <SlCalender />
 Book a Test Drive
        </Link>
      </div>
    </header>
  );
}

export default Navbar;