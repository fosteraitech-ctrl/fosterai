import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useProductsData } from '../../util/useProductsData';
import { useSeo, buildBreadcrumbJsonLd, buildJsonLdGraph } from '../../util/useSeo';
import '../home/home-modern.css';

const ProductsPage = () => {
  const { products } = useProductsData();

  useSeo({
    title: 'Enterprise Products | FosterAI Technologies',
    description:
      'School ERP, Hospital Management System, Construction ERP, CRM, HRMS, and more — ready-built enterprise platforms from FosterAI Technologies, configurable to your organization.',
    path: '/products',
    jsonLd: buildJsonLdGraph([buildBreadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Products', path: '/products' }])]),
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
        <p className="section-kicker">Enterprise Products</p>
        <h1 className="section-title mt-3 max-w-3xl">
          Ready-built platforms for the operations that run your organization
        </h1>
        <p className="section-subtitle mt-4 max-w-3xl">
          Alongside custom software delivery, FosterAI owns and maintains a portfolio of enterprise products —
          built once, refined across real deployments, and ready to configure for your organization instead of
          building from zero.
        </p>
      </section>

      <main id="main-content" className="mx-auto max-w-7xl px-4 pb-20 sm:px-8">
        <div className="services-grid">
          {products.map((product, index) => (
            <article key={product.slug} className="service-card">
              <div className="service-card-media">
                {product.image ? (
                  <img src={product.image} alt={product.title} loading="lazy" />
                ) : (
                  <div className="service-card-media-fallback">{product.icon}</div>
                )}
              </div>
              <div className="service-card-top">
                <span className="service-icon">{product.icon}</span>
                <span className="service-index">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <span className="service-tag">{product.industry}</span>
              <h3>{product.title}</h3>
              <p>{product.shortDesc}</p>
              <Link to={`/products/${product.slug}`}>
                Explore product <FaArrowRight />
              </Link>
            </article>
          ))}
        </div>

        <div className="ai-cta mt-16 p-8 sm:p-12">
          <p className="cta-kicker">Don't see an exact fit?</p>
          <h2 className="section-title">We customize every product to your operations, not the other way around.</h2>
          <p className="mt-4 max-w-3xl text-slate-300">
            Every FosterAI product is configurable — workflows, roles, and reporting can be adapted to how your
            organization already works.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/#contact" className="ai-btn-primary">
              Request a Demo <FaArrowRight className="ml-2 inline" />
            </Link>
            <Link to="/services" className="ai-btn-secondary">Explore Our Services</Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductsPage;
