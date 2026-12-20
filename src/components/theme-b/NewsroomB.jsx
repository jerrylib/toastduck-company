import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const LOCAL_COVERS = {
  1: 'https://images.toastduck.com/circuit-breaker-cover-460x200.jpg',
  2: 'https://images.toastduck.com/Gemini_Generated_Image_yc1uqsyc1uqsyc1u.jpg',
  3: 'https://images.toastduck.com/Gemini_Generated_Image_thierothierothie.png',
  4: 'https://images.toastduck.com/Gemini_Generated_Image_ooi6iiooi6iiooi6-01KPCQA4QYGD1F1S6S9ZBF58BY.png',
};

const TAG_BY_ID = { 4: 'Guide', 3: 'Offer', 2: 'Payments', 1: 'Promotion' };

const fmtDate = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
};

const coverFor = (item) => LOCAL_COVERS[String(item.url)] || item.urlToImage;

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

  const [featured, ...rest] = articles;
  const side = rest.slice(0, 3);

  return (
    <section className="sec news" id="news">
      <div className="wrap">
        <div className="sec-head">
          <span className="kicker">05 — Newsroom</span>
          <h2>News &amp; product notes</h2>
          <p>
            Product launches, price changes and short buying guides — the things that actually
            change your order.
          </p>
        </div>

        <div className="news-wrap">
          <Link
            className="nf"
            to={`/news/${featured.url}/`}
            state={{ article: featured }}
          >
            <div className="nf-cover">
              <img src={coverFor(featured)} alt={featured.title} width="800" height="500" />
            </div>
            <div className="nf-body">
              <span className="nf-tag">
                {TAG_BY_ID[String(featured.url)] || 'Update'} · {fmtDate(featured.publishedAt)}
              </span>
              <h3>{featured.title}</h3>
              <p>{featured.description}</p>
              <span className="nf-more">Read the article →</span>
            </div>
          </Link>

          <div className="news-side">
            {side.map((item) => (
              <Link
                className="art"
                key={item.url}
                to={`/news/${item.url}/`}
                state={{ article: item }}
              >
                <div className="art-th">
                  <img src={coverFor(item)} alt={item.title} width="800" height="430" />
                </div>
                <div className="art-txt">
                  <span className="art-date">
                    {fmtDate(item.publishedAt)} · {TAG_BY_ID[String(item.url)] || 'Update'}
                  </span>
                  <h4>{item.title}</h4>
                </div>
              </Link>
            ))}
            <Link className="btn btn-ghost news-foot" to="/news/">
              All articles
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsroomB;