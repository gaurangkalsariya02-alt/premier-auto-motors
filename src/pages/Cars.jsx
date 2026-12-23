import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Cars.css";

const carsData = [
  {
    id: 1,
    name: "BMW M4 Competition",
    brand: "BMW",
    type: "New",
    price: "₹1.48 Crore",
    fuel: "Petrol",
    transmission: "Automatic",
    year: "2026",
    image: "/images/home.jpg",
  },
  {
    id: 2,
    name: "Mercedes-Benz AMG C43",
    brand: "Mercedes-Benz",
    type: "New",
    price: "₹98.00 Lakh",
    fuel: "Petrol",
    transmission: "Automatic",
    year: "2026",
    image: "/images/home1.jpg",
  },
  {
    id: 3,
    name: "Audi Q7 Quattro",
    brand: "Audi",
    type: "Used",
    price: "₹72.50 Lakh",
    fuel: "Petrol",
    transmission: "Automatic",
    year: "2023",
    image: "/images/home2.jpg",
  },
  {
    id: 4,
    name: "Toyota Fortuner Legender",
    brand: "Toyota",
    type: "Used",
    price: "₹38.00 Lakh",
    fuel: "Diesel",
    transmission: "Automatic",
    year: "2024",
    image: "/images/home3.jpg",
  },
  {
    id: 5,
    name: "Porsche 911 Carrera",
    brand: "Porsche",
    type: "New",
    price: "₹1.99 Crore",
    fuel: "Petrol",
    transmission: "Automatic",
    year: "2026",
    image: "/images/home4.jpg",
  },
  {
    id: 6,
    name: "Lexus ES 300h",
    brand: "Lexus",
    type: "Used",
    price: "₹54.00 Lakh",
    fuel: "Hybrid",
    transmission: "Automatic",
    year: "2023",
    image: "/images/home5.jpg",
  },
  {
    id: 7,
    name: "Kia Carens Clavis",
    brand: "Kia",
    type: "New",
    price: "₹21.79 Lakh",
    fuel: "Petrol",
    transmission: "Automatic",
    year: "2026",
    image: "/images/home6.jpg",
  },
];

function Cars() {
  const [filter, setFilter] = useState("All");

  const filteredCars =
    filter === "All"
      ? carsData
      : carsData.filter((car) => car.type === filter);

  return (
    <div className="cars-page">
      <div className="cars-header">
        <h1>Our Inventory</h1>
        <h1>EXPLORE OUR CARS</h1>
        <p>Our New and Used Cars</p>

        <div className="filter-buttons">
          <button
            className={filter === "All" ? "filter-btn active" : "filter-btn"}
            onClick={() => setFilter("All")}
          >
            All Cars
          </button>
          <button
            className={filter === "New" ? "filter-btn active" : "filter-btn"}
            onClick={() => setFilter("New")}
          >
            New Cars
          </button>
          <button
            className={filter === "Used" ? "filter-btn active" : "filter-btn"}
            onClick={() => setFilter("Used")}
          >
            Used Cars
          </button>
        </div>
      </div>

      <div className="cars-grid">
        {filteredCars.map((car) => (
          <div className="car-card" key={car.id}>
            <div className="car-img-box">
              <img src={car.image} alt={car.name} className="car-img" />
              <span className="car-badge">{car.type}</span>
            </div>

            <div className="car-info">
              <span className="car-brand">{car.brand}</span>
              <h3>{car.name}</h3>
              <p className="car-price">{car.price}</p>

              <div className="car-specs">
                <span>{car.year}</span>
                <span>{car.fuel}</span>
                <span>{car.transmission}</span>
              </div>

              <div className="car-actions">
                <Link to="/contact" className="car-btn-red">
                  Book Test Drive
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Cars;