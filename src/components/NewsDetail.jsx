import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const NewsDetail = () => {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(!article);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setArticle(null);
    fetch('/news/data.json')
      .then((response) => response.ok ? response.json() : null)
      .then((data) => {
        if (active) setArticle((data?.articles || []).find((item) => item.url === id) || null);
      })
      .catch(() => { if (active) setArticle(null); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  if (loading) {
    return (
      <section className="section-lg bg-gray-50 min-h-[400px]">
        <div className="container px-4">
          <div className="text-center text-gray-500 py-10">Loading...</div>
        </div>
      </section>
    );
  }

  if (!article) {
    return (
      <section className="section-lg bg-gray-50 min-h-[400px]">
        <div className="container px-4">
          <div className="text-center text-gray-400 py-10">Article not found</div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-lg bg-gray-50">
      <div className="container px-4">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10 col-xl-8">
            <Link to="/news/" className="inline-block my-4 text-sky-500 hover:text-sky-600 no-underline">
              &larr; Back to News
            </Link>
            {article.urlToImage && (
              <img
                src={article.urlToImage}
                srcSet={article.smallImage ? `${article.smallImage} 800w, ${article.urlToImage} 1600w` : undefined}
                alt={article.title}
                className="w-full h-auto max-h-[400px] object-cover rounded-lg mb-6"
              />
            )}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {article.title}
            </h1>
            <div className="post-meta text-sm text-gray-600 mb-6">
              <div className="group flex flex-wrap gap-2">
                <span className="text-sky-500">
                  <time>{article.publishedAt?.split('T')[0]}</time>
                </span>
                <span className="text-gray-400">|</span>
                <span className="text-gray-400">
                  by {article.author || article.source?.name}
                </span>
              </div>
            </div>
            <div className="post-classic-body">
              <div
                className="text-base leading-relaxed text-gray-700"
                dangerouslySetInnerHTML={{ __html: article.content || article.description }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsDetail;
