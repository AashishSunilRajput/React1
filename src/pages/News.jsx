import { useEffect, useState } from "react";
import { getNews } from "../services/api";

const News = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getNews()
      .then((res) => {
        setNews(res.data || res.results || []);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load news");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner" aria-hidden="true" />
        <p>Loading news...</p>
      </div>
    );
  }

  if (error) {
    return (
      <section className="section">
        <div className="error-state">
          <p>{error}</p>
        </div>
      </section>
    );
  }

  if (!news || news.length === 0) {
    return (
      <section className="section">
        <h1>News</h1>
        <div className="empty-state">
          <p>No news found.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="section light">
      <h1>News</h1>
      <p>Latest updates and articles.</p>
      <div className="news-grid">
        {news.map((article) => (
          <article key={article.id || article.slug || Math.random()} className="news-card">
            {article.image_url ? (
              <img
                src={article.image_url}
                alt={article.title || ""}
                className="news-image"
              />
            ) : (
              <div className="news-image-placeholder" aria-hidden="true">📰</div>
            )}
            <div className="news-content">
              <h3>{article.title}</h3>
              <p className="news-summary">{article.content || article.summary}</p>
              <div className="news-meta">
                <span>{article.news_site || article.source}</span>
                <span>
                  {article.created_at
                    ? new Date(article.created_at).toLocaleDateString()
                    : ""}
                </span>
              </div>
              {(article.url || article.slug) && (
                <a
                  href={article.url || article.slug}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="news-link"
                >
                  Read more →
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default News;
