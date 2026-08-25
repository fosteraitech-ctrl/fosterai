import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaRegCalendarAlt, FaRegUser } from 'react-icons/fa';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useBlogData } from '../../util/useBlogData';
import { useSeo, buildBreadcrumbJsonLd, buildJsonLdGraph } from '../../util/useSeo';
import '../home/home-modern.css';

const formatDate = (value: string) =>
  value
    ? new Date(value).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })
    : '';

const BlogHub = () => {
  const { posts, loading } = useBlogData();

  useSeo({
    title: 'Blog | FosterAI Technologies',
    description:
      'Insights on software engineering, AI, cloud infrastructure, and enterprise products from the FosterAI Technologies team.',
    path: '/blog',
    jsonLd: buildJsonLdGraph([buildBreadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }])]),
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="ai-page min-h-screen">
      <div className="ai-noise" />
      <div className="ai-grid" />
      <Navbar />

      <section className="section-anchor relative mx-auto max-w-7xl px-4 pb-6 pt-14 sm:px-8 sm:pt-20">
        <p className="section-kicker">Blog</p>
        <h1 className="section-title mt-3 max-w-3xl">
          Insights on software, AI, and building technology that scales
        </h1>
        <p className="section-subtitle mt-4 max-w-3xl">
          Notes from our engineering, AI, and delivery teams — practical takeaways from the systems we build.
        </p>
      </section>

      <main id="main-content" className="mx-auto max-w-7xl px-4 pb-20 sm:px-8">
        {!loading && posts.length === 0 ? (
          <div className="ai-glass p-10 text-center">
            <p className="text-sm text-slate-600">No blog posts published yet. Check back soon.</p>
          </div>
        ) : (
          <div className="services-grid">
            {posts.map((post, index) => (
              <article key={post.slug} className="service-card">
                <div className="service-card-media">
                  {post.image ? (
                    <img src={post.image} alt={post.title} loading="lazy" />
                  ) : (
                    <div className="service-card-media-fallback">
                      <FaRegCalendarAlt />
                    </div>
                  )}
                </div>
                <div className="service-card-top">
                  <span className="service-tag">{post.category}</span>
                  <span className="service-index">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <div className="mt-3 flex items-center gap-3 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1"><FaRegUser /> {post.author}</span>
                  {post.publishedAt ? (
                    <span className="inline-flex items-center gap-1"><FaRegCalendarAlt /> {formatDate(post.publishedAt)}</span>
                  ) : null}
                </div>
                <Link to={`/blog/${post.slug}`}>
                  Read more <FaArrowRight />
                </Link>
              </article>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default BlogHub;
