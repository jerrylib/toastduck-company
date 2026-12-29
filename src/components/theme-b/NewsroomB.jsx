import Arrow from './Arrow';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const fmtDate = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
};


const NewsroomB = () => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    let alive = true;
    fetch('/news/data.json')
      .then((res) => (res.ok ? res.json() : { articles: [] }))
      .then((data) => {
        if (alive) setArticles(Array.isArray(data.articles) ? data.articles : []);
      })
      .catch(() => {
        if (alive) setArticles([]);
      });
    return () => {
      alive = false;
    };
  }, []);

  if (!articles.length) return null;

  return (
    <section className="sec news" id="news">
      <div className="wrap news-in">
        <div>
          <span className="kicker">Newsroom</span>
          <h2>Latest news</h2>
          <Link className="text-link" to="/news/">All articles <Arrow direction="right" /></Link>
        </div>
        <div>
          {articles.slice(0, 3).map(article => (
            <Link className="article-link" key={article.url} to={'/news/' + article.url + '/'} state={{ article }}>
              <time dateTime={article.publishedAt}>{fmtDate(article.publishedAt)}</time>
              <strong>{article.title}</strong>
              <Arrow direction="external" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsroomB;
