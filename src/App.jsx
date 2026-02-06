import { useEffect, useState } from "react";
import "./App.css";

// Car component moved inline for single file
function Car({ id, name, brand, year, price, color }) {
  return (
    <article className="car-card">
      <div className="car-header">
        <h3>{name}</h3>
        <span className="car-brand">{brand}</span>
      </div>
      <div className="car-details">
        <div className="detail">
          <span className="label">Year:</span>
          <span className="value">{year}</span>
        </div>
        <div className="detail">
          <span className="label">Price:</span>
          <span className="value">${price.toLocaleString()}</span>
        </div>
        <div className="detail">
          <span className="label">Color:</span>
          <span className="value color-sample" style={{ backgroundColor: color }}>
            {color}
          </span>
        </div>
      </div>
    </article>
  );
}

export default function App() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortBy, setSortBy] = useState("name");

  const fetchCars = () => {
    setLoading(true);
    setError(null);
    
    fetch("api/v1/cars")
      .then(res => {
        if (!res.ok) {
          throw new Error(`Failed to load: ${res.status} ${res.statusText}`);
        }
        return res.json();
      })
      .then(data => {
        setCars(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message || "Failed to fetch car data");
        setLoading(false);
        console.error("Fetch error:", err);
      });
  };

  useEffect(() => {
    fetchCars();
  }, []);

  // Sort cars based on selected criteria
  const sortedCars = [...cars].sort((a, b) => {
    if (sortBy === "price") return a.price - b.price;
    if (sortBy === "year") return b.year - a.year;
    if (sortBy === "brand") return a.brand.localeCompare(b.brand);
    return a.name.localeCompare(b.name);
  });

  if (loading && cars.length === 0) {
    return (
      <main className="layout">
        <header className="topbar">
          <h1>Car Inventory</h1>
          <span className="subtitle">Admin Dashboard</span>
        </header>
        <div className="state">
          <div className="spinner"></div>
          <p>Loading car data...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="layout">
        <header className="topbar">
          <h1>Car Inventory</h1>
          <span className="subtitle">Admin Dashboard</span>
        </header>
        <div className="state error-state">
          <p className="error-message">⚠️ Error: {error}</p>
          <p className="hint">Please check your connection and try again.</p>
          <button onClick={fetchCars} className="retry-btn">
            ↻ Retry Loading
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="layout">
      <header className="topbar">
        <div className="header-left">
          <h1>Car Inventory</h1>
          <span className="subtitle">Admin Dashboard</span>
        </div>
        <div className="header-controls">
          <div className="sort-controls">
            <label htmlFor="sort-select">Sort by: </label>
            <select 
              id="sort-select"
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="name">Name (A-Z)</option>
              <option value="brand">Brand (A-Z)</option>
              <option value="year">Year (Newest)</option>
              <option value="price">Price (Low-High)</option>
            </select>
          </div>
          <div className="stats">
            <span className="stat-badge">{sortedCars.length} cars</span>
          </div>
        </div>
      </header>

      {sortedCars.length === 0 ? (
        <div className="state">
          <p>📭 No cars available in inventory</p>
          <button onClick={fetchCars} className="retry-btn">
            Refresh
          </button>
        </div>
      ) : (
        <>
          <div className="summary-bar">
            <p>Showing {sortedCars.length} cars • Sorted by {
              sortBy === "name" ? "Name" :
              sortBy === "brand" ? "Brand" :
              sortBy === "year" ? "Year (Newest First)" :
              "Price (Low to High)"
            }</p>
          </div>
          <section className="grid">
            {sortedCars.map(car => (
              <Car key={car.id} {...car} />
            ))}
          </section>
        </>
      )}
    </main>
  );
}