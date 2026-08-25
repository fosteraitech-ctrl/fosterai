import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { FaArrowRight, FaRegCalendarAlt, FaRegUser } from 'react-icons/fa';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useBlogData } from '../../util/useBlogData';
import { useSeo, buildBreadcrumbJsonLd, buildJsonLdGraph, SITE_URL } from '../../util/useSeo';
import '../home/home-modern.css';

const formatDate = (value: string) =>
  value
    ? new Date(value).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })
    : '';

const BlogDetail = () => {
  const { slug } = useParams();
  const { posts, loading } = useBlogData();
  const post = posts.find((item) => item.slug === slug);

  useSeo({
    title: post ? `${post.title} | FosterAI Technologies` : 'FosterAI Technologies',
    description: post ? post.excerpt.slice(0, 300) : '',
    path: `/blog/${slug || ''}`,
    jsonLd: post
      ? buildJsonLdGraph([
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          {
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.excerpt,
            author: { '@type': 'Organization', name: post.author },
            datePublished: post.publishedAt,
            publisher: { '@type': 'Organization', name: 'FosterAI Technologies', url: SITE_URL },
          },
        ])
      : undefined,
  });

  useEffect(() => {
    if (post) window.scrollTo(0, 0);
  }, [post]);

  if (!post) {
    if (loading) return null;
    return <Navigate to="/blog" replace />;
  }

  const otherPosts = posts.filter((item) => item.slug !== post.slug).slice(0, 3);
  const paragraphs = post.content.split(/\n{2,}/).filter(Boolean);

  return (
    <div className="ai-page min-h-screen">
      <div className="ai-noise" />
      <div className="ai-grid" />
      <Navbar />

      <section className="section-anchor relative mx-auto max-w-7xl px-4 pb-6 pt-14 sm:px-8 sm:pt-20">
        <Link to="/blog" className="hero-eyebrow">← Blog</Link>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <span className="service-tag">{post.category}</span>
        </div>
        <h1 className="section-title mt-3 max-w-3xl">{post.title}</h1>
        <div className="mt-4 flex items-center gap-4 text-sm text-slate-500">
          <span className="inline-flex items-center gap-1"><FaRegUser /> {post.author}</span>
          {post.publishedAt ? (
            <span className="inline-flex items-center gap-1"><FaRegCalendarAlt /> {formatDate(post.publishedAt)}</span>
          ) : null}
        </div>
      </section>

      <main id="main-content" className="mx-auto max-w-7xl px-4 pb-20 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="ai-glass p-6 sm:p-8">
            {post.image ? (
              <img src={post.image} alt={post.title} className="mb-6 h-64 w-full rounded-2xl object-cover" />
            ) : null}
            {paragraphs.map((paragraph, index) => (
              <p key={index} className="mt-3 text-sm leading-7 text-slate-600 first:mt-0">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="ai-cta p-6">
            <p className="cta-kicker">Have a project in mind?</p>
            <h3 className="text-lg font-semibold text-white">Talk to our team about your next build.</h3>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link to="/#contact" className="ai-btn-primary">
                Start a Project <FaArrowRight className="ml-2 inline" />
              </Link>
            </div>
          </div>
        </div>

        {otherPosts.length ? (
          <div className="mt-16">
            <h2 className="section-title">More from the blog</h2>
            <div className="services-grid mt-6">
              {otherPosts.map((item) => (
                <article key={item.slug} className="service-card">
                  <div className="service-card-media">
                    {item.image ? (
                      <img src={item.image} alt={item.title} loading="lazy" />
                    ) : (
                      <div className="service-card-media-fallback">
                        <FaRegCalendarAlt />
                      </div>
                    )}
                  </div>
                  <span className="service-tag">{item.category}</span>
                  <h3>{item.title}</h3>
                  <p>{item.excerpt}</p>
                  <Link to={`/blog/${item.slug}`}>
                    Read more <FaArrowRight />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        ) : null}
      </main>

      <Footer />
    </div>
  );
};

export default BlogDetail;
