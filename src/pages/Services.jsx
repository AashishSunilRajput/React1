import { useEffect, useState } from "react";
import { getServices } from "../services/api";

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    getServices()
      .then((res) => {
        setBlogs(res.data || []);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load services");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner" aria-hidden="true" />
        <p>Loading blogs...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="section">
        <div className="error-state">
          <p>{error}</p>
        </div>
      </div>
    );
  }
  if (!services || services.length === 0) {
    return (
      <section className="section">
        <h1>Services</h1>
        <div className="empty-state">
          <p>No blogs found.</p>
        </div>
      </section>
    );
  }
  return (
    <section className="section light">
      <h1>Our Services</h1>
      <p>We deliver quality solutions tailored to your needs.</p>
      <div className="services">
        {services.map((s, i) => (
          <div key={i} className="card">
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
