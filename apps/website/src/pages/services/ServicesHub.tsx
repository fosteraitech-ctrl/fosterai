import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useServicesData } from '../../util/useServicesData';
import { useSeo, buildBreadcrumbJsonLd, buildJsonLdGraph } from '../../util/useSeo';
import '../home/home-modern.css';

const categoryAnchors: Record<string, string> = {
  'AI & Data': 'ai-solutions',
};

const ServicesHub = () => {
  const { services, serviceCategories, digitalServices } = useServicesData();

  useSeo({
    title: 'Technology Services | FosterAI Technologies',
    description:
      'Custom software development, AI & machine learning, cloud solutions, mobile app development, and IT consulting from FosterAI Technologies — engineering, AI, and cloud capability for every stage of your product.',
    path: '/services',
    jsonLd: buildJsonLdGraph([buildBreadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }])]),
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
        <p className="section-kicker">Technology Services</p>
        <h1 className="section-title mt-3 max-w-3xl">
          Engineering, AI, and cloud capability for every stage of your product
        </h1>
        <p className="section-subtitle mt-4 max-w-3xl">
          From first architecture decision to production deployment, our teams cover the full technology stack —
          software engineering, applied AI, data, cloud infrastructure, and the consulting and staffing support to
          keep delivery moving.
        </p>
      </section>

      <main id="main-content" className="mx-auto max-w-7xl px-4 pb-20 sm:px-8">
        {serviceCategories.map((category) => (
          <div key={category} id={categoryAnchors[category]} className="section-anchor mt-14 first:mt-0">
            <h2 className="text-xl font-semibold text-slate-900">{category}</h2>
            <div className="services-grid mt-5">
              {services
                .filter((service) => service.category === category)
                .map((service, index) => (
                  <article key={service.slug} className="service-card">
                    <div className="service-card-media">
                      {service.image ? (
                        <img src={service.image} alt={service.title} loading="lazy" />
                      ) : (
                        <div className="service-card-media-fallback">{service.icon}</div>
                      )}
                    </div>
                    <div className="service-card-top">
                      <span className="service-icon">{service.icon}</span>
                      <span className="service-index">{String(index + 1).padStart(2, '0')}</span>
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.shortDesc}</p>
                    <Link to={`/services/${service.slug}`}>
                      Learn more <FaArrowRight />
                    </Link>
                  </article>
                ))}
            </div>
          </div>
        ))}

        <div id="digital-growth" className="section-anchor mt-14">
          <h2 className="text-xl font-semibold text-slate-900">Digital Growth</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-500">
            Supporting services for teams that need visibility and brand presence alongside their technology build.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {digitalServices.map((item) => (
              <article key={item.slug} className="ai-glass ai-hover p-5">
                <span className="service-icon">{item.icon}</span>
                <h3 className="mt-3 text-base font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.shortDesc}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="ai-cta mt-16 p-8 sm:p-12">
          <p className="cta-kicker">Not sure where to start?</p>
          <h2 className="section-title">Tell us the problem — we'll recommend the right combination of services.</h2>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/#contact" className="ai-btn-primary">
              Talk to an Expert <FaArrowRight className="ml-2 inline" />
            </Link>
            <Link to="/products" className="ai-btn-secondary">See Our Products</Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ServicesHub;
