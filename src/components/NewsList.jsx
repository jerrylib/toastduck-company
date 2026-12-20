import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const NewsList = () => {
  const [newsItems, setNewsItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // SEO updates
    document.title = 'Industry News - ABB & Schneider Electric | Toastduck';
    document.querySelector('meta[name="description"]')?.setAttribute('content', 'Stay updated with the latest industry news on ABB, Schneider Electric, Siemens, automation, and electrical equipment from Toastduck.');
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', window.location.href);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', 'Industry News - ABB & Schneider Electric | Toastduck');
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', window.location.href);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', 'Stay updated with the latest industry news on ABB, Schneider Electric, Siemens, automation, and electrical equipment.');
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', 'Industry News - ABB & Schneider Electric | Toastduck');
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', 'Stay updated with the latest industry news on ABB, Schneider Electric, Siemens, automation, and electrical equipment.');
  }, []);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        const response = await fetch('/news/data.json');
        if (!response.ok) {
          throw new Error('Failed to fetch news');
        }
        const data = await response.json();
        setNewsItems(data.articles || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  const handleArticleClick = (article) => {
    navigate(`/news/${encodeURIComponent(article.url)}/`, { state: { article } });
  };

  const head = (
    <header className="tbx-head">
      <span className="eyebrow">Newsroom</span>
      <h1>News &amp; product notes</h1>
      <p>
        Product launches, price changes and short buying guides from our Kwun Tong
        desk — the things that actually change your order.
      </p>
    </header>
  );

  if (loading || error) {
    return (
      <section>
        <div className="container">
          {head}
          <div className="tbx-empty">
            {loading ? 'Loading…' : 'News is temporarily unavailable. Please check back soon.'}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="container">
        {head}
        <div className="tbx-grid">
          {newsItems.map((item, index) => (
            <article key={item.url || index} className="tbx-card">
              <button
                type="button"
                className="tbx-cover"
                onClick={() => handleArticleClick(item)}
                aria-label={item.title}
              >
                <img
                  src={item.urlToImage}
                  alt={item.title}
                  width="640"
                  height="400"
                  loading="lazy"
                />
              </button>
              <div className="tbx-body">
                <div className="tbx-meta">
                  <b>{item.category || 'News'}</b>
                  <i />
                  <span>{item.publishedAt?.split('T')[0]}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description || item.summary}</p>
                <button
                  type="button"
                  className="tbx-more"
                  onClick={() => handleArticleClick(item)}
                >
                  Read article →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsList;