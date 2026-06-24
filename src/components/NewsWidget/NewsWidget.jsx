import { useEffect, useState } from "react";
import { getNews } from "../../api/newsApi";
import "./NewsWidget.css";

function NewsWidget() {
  const [articles, setArticles] = useState([]);
  const [index, setIndex] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchNews();
  }, []);

  useEffect(() => {
    if (articles.length === 0) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % articles.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [articles]);

  const fetchNews = async () => {
    try {
      setLoading(true);

      const data = await getNews();

      setArticles(data);
      setError("");
    } catch (err) {
      setError("Failed to load news");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="news-card">
        <h2>Loading News...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="news-card">
        <h2>{error}</h2>
      </div>
    );
  }

  if (articles.length === 0) {
    return (
      <div className="news-card">
        <h2>No News Available</h2>
      </div>
    );
  }

  const article = articles[index];

  return (
    <div className="news-card">
      <img
        src={article.urlToImage || "https://via.placeholder.com/600x300"}
        alt="news"
      />

      <div className="news-content">
        <h2>{article.title}</h2>

        <p>{article.description}</p>
      </div>
    </div>
  );
}

export default NewsWidget;