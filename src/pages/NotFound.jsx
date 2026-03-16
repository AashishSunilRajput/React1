import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="section">
      <div className="not-found">
        <h1>404</h1>
        <p>Page Not Found</p>
        <Link to="/" className="back-link">
          ← Back to Home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
