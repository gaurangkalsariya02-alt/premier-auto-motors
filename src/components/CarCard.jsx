import React from "react";

function CarCard({ car }) {
  return (
    <div className="car-card">
      <div className="car-img-box">
        <img src={car.image} alt={car.name} />
        <span className={car.type === "NEW" ? "badge new" : "badge used"}>
          {car.type}
        </span>
      </div>

      <div className="car-info">
        <h3>{car.name}</h3>
        <p className="car-price">{car.price}</p>
        <p className="car-specs">
          {car.fuel} • {car.transmission} • {car.seats}
        </p>
        <a href="#contact" className="btn-outline">
          View Details
        </a>
      </div>
    </div>
  );
}

export default CarCard;