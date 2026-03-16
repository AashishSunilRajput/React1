import { useEffect, useState } from "react";
import { getBlogs } from "../services/api";
import "../assets/style.css";

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getBlogs()
      .then((res) => {
        setBlogs(res.data || []);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load blogs");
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

  if (!blogs || blogs.length === 0) {
    return (
      <section className="section">
        <h1>Blogs</h1>
        <div className="empty-state">
          <p>No blogs found.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="section light">
      <h1>Blogs</h1>
      <p>Latest articles and insights.</p>
      <div className="blog-grid">
        {blogs.map((blog) => (
          <article key={blog.id} className="blog-card">
            <h3>{blog.title}</h3>
            <p>{blog.content}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Blog;
