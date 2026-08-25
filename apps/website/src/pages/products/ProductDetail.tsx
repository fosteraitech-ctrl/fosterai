import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { FaArrowRight, FaCheckCircle } from 'react-icons/fa';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useProductsData } from '../../util/useProductsData';
import { useSeo, buildBreadcrumbJsonLd, buildJsonLdGraph } from '../../util/useSeo';
import '../home/home-modern.css';

const ProductDetailPage = () => {
  const { slug } = useParams();
  const { products, loading } = useProductsData();
  const product = products.find((item) => item.slug === slug);

  useSeo({
    title: product ? `${product.title} | FosterAI Technologies` : 'FosterAI Technologies',
    description: product ? `${product.shortDesc} ${product.longDesc}`.slice(0, 300) : '',
    path: `/products/${slug || ''}`,
    jsonLd: product
      ? buildJsonLdGraph([
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Products', path: '/products' },
            { name: product.title, path: `/products/${product.slug}` },
          ]),
          {
            '@type': 'Product',
            name: product.title,
            description: product.longDesc,
            category: product.industry,
            brand: { '@type': 'Organization', name: 'FosterAI Technologies' },
          },
        ])
      : undefined,
  });

  useEffect(() => {
    if (product) {
      window.scrollTo(0, 0);
    }
  }, [product]);

  if (!product) {
    if (loading) return null;
    return <Navigate to="/products" replace />;
  }

  const otherProducts = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <div className="ai-page min-h-screen">
      <div className="ai-noise" />
      <div className="ai-grid" />
      <Navbar />

      <section className="section-anchor relative mx-auto max-w-7xl px-4 pb-6 pt-14 sm:px-8 sm:pt-20">
        <Link to="/products" className="hero-eyebrow">← Enterprise Products</Link>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <span className="service-icon text-2xl">{product.icon}</span>
          <span className="service-tag">{product.industry}</span>
        </div>
        <h1 className="section-title mt-3 max-w-3xl">{product.title}</h1>
        <p className="section-subtitle mt-3 max-w-3xl">{product.tagline}</p>
      </section>

      <main id="main-content" className="mx-auto max-w-7xl px-4 pb-20 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="ai-glass p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-slate-900">Overview</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{product.longDesc}</p>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">What's included</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-slate-600">
                  <FaCheckCircle className="mt-1 flex-shrink-0 text-[var(--it-blue)]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <div className="ai-glass p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--it-blue-dark)]">Ideal for</p>
              <p className="mt-2 text-sm leading-7 text-slate-600">{product.idealFor}</p>
            </div>
            <div className="ai-cta p-6">
              <p className="cta-kicker">Interested in {product.title}?</p>
              <h3 className="text-lg font-semibold text-white">Request a walkthrough and a tailored quote.</h3>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link to="/#contact" className="ai-btn-primary">
                  Request a Demo <FaArrowRight className="ml-2 inline" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {otherProducts.length ? (
          <div className="mt-16">
            <h2 className="section-title">Other products</h2>
            <div className="services-grid mt-6">
              {otherProducts.map((item) => (
                <article key={item.slug} className="service-card">
                  <div className="service-card-top">
                    <span className="service-icon">{item.icon}</span>
                  </div>
                  <span className="service-tag">{item.industry}</span>
                  <h3>{item.title}</h3>
                  <p>{item.shortDesc}</p>
                  <Link to={`/products/${item.slug}`}>
                    Explore product <FaArrowRight />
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

export default ProductDetailPage;
