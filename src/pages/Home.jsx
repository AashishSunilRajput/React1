import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <section className="hero">
        <h1>Welcome to Ashish.dev</h1>
        <p>Building modern React applications with clean code and great user experiences.</p>
        <div className="hero-actions">
          <Link to="/services" className="hero-btn primary">Our Services</Link>
          <Link to="/contact" className="hero-btn secondary">Get in Touch</Link>
        </div>
      </section>
      <section className="section light">
        <h1>What We Do</h1>
        <p>Explore our services and discover how we can help bring your ideas to life.</p>
        <div className="services">
          <div className="card">
            <h3>React Development</h3>
            <p>Modern, performant React applications with best practices.</p>
          </div>
          <div className="card">
            <h3>UI Design</h3>
            <p>Clean, responsive interfaces that users love.</p>
          </div>
          <div className="card">
            <h3>API Integration</h3>
            <p>Seamless backend connectivity and data management.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
