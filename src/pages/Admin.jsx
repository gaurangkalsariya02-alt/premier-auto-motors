import { useState } from "react";
import "./Admin.css";

function Admin() {
  const [cars, setCars] = useState([
    { id: 1, brand: "BMW", name: "BMW M4 Competition", price: "₹1.48 Cr", type: "New" },
    { id: 2, brand: "Mercedes-Benz", name: "Mercedes AMG GT", price: "₹2.20 Cr", type: "New" },
    { id: 3, brand: "Audi", name: "Audi Q7 Quattro", price: "₹68 Lakh", type: "Used" },
  ]);

  const [brand, setBrand] = useState("");
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [type, setType] = useState("New");

  const handleAddCar = (e) => {
    e.preventDefault();
    if (!brand || !name || !price) return;

    const newCar = {
      id: Date.now(),
      brand,
      name,
      price,
      type,
    };

    setCars([newCar, ...cars]);
    setBrand("");
    setName("");
    setPrice("");
    setType("New");
  };

  const handleDelete = (id) => {
    setCars(cars.filter((car) => car.id !== id));
  };

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div>
          <h1>
            Admin <span>Dashboard</span>
          </h1>
          <p>Manage Premier Auto Motors inventory and listings</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="admin-stats">
        <div className="admin-stat-card">
          <h3>{cars.length}</h3>
          <p>Total Listed Cars</p>
        </div>
        <div className="admin-stat-card">
          <h3>{cars.filter((c) => c.type === "New").length}</h3>
          <p>New Cars</p>
        </div>
        <div className="admin-stat-card">
          <h3>{cars.filter((c) => c.type === "Used").length}</h3>
          <p>Used Cars</p>
        </div>
        <div className="admin-stat-card">
          <h3>12</h3>
          <p>Pending Inquiries</p>
        </div>
      </div>

      {/* Add New Car Form */}
      <div className="admin-form-card">
        <h2>Add New Car</h2>
        <form className="admin-form" onSubmit={handleAddCar}>
          <input
            type="text"
            placeholder="Brand (e.g. BMW)"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
          />
          <input
            type="text"
            placeholder="Model Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Price (e.g. ₹85 Lakh)"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="New">New</option>
            <option value="Used">Used</option>
          </select>
          <button type="submit" className="admin-add-btn">
            + Add Car
          </button>
        </form>
      </div>

      {/* Inventory Table */}
      <div className="admin-table-card">
        <h2>Car Inventory</h2>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Brand</th>
              <th>Model</th>
              <th>Price</th>
              <th>Type</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {cars.map((car) => (
              <tr key={car.id}>
                <td>{car.brand}</td>
                <td>{car.name}</td>
                <td>{car.price}</td>
                <td>
                  <span className="status-badge">{car.type}</span>
                </td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(car.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Admin;