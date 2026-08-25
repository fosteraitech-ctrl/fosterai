import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { FaArrowRight, FaCheckCircle } from 'react-icons/fa';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useServicesData } from '../../util/useServicesData';
import { useSeo, buildBreadcrumbJsonLd, buildJsonLdGraph, SITE_URL } from '../../util/useSeo';
import '../home/home-modern.css';

const ServiceDetailPage = () => {
  const { slug } = useParams();
  const { services, loading } = useServicesData();
  const service = services.find((item) => item.slug === slug);

  useSeo({
    title: service ? `${service.title} | FosterAI Technologies` : 'FosterAI Technologies',
    description: service ? `${service.shortDesc} ${service.longDesc}`.slice(0, 300) : '',
    path: `/services/${slug || ''}`,
    jsonLd: service
      ? buildJsonLdGraph([
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
          {
            '@type': 'Service',
            name: service.title,
            description: service.longDesc,
            serviceType: service.category,
            areaServed: 'IN',
            provider: { '@type': 'Organization', name: 'FosterAI Technologies', url: SITE_URL },
          },
        ])
      : undefined,
  });

  useEffect(() => {
    if (service) {
      window.scrollTo(0, 0);
    }
  }, [service]);

  if (!service) {
    if (loading) return null;
    return <Navigate to="/services" replace />;
  }

  const relatedServices = services
    .filter((item) => item.category === service.category && item.slug !== service.slug)
    .slice(0, 3);

  return (
    <div className="ai-page min-h-screen">
      <div className="ai-noise" />
      <div className="ai-grid" />
      <Navbar />

      <section className="section-anchor relative mx-auto max-w-7xl px-4 pb-6 pt-14 sm:px-8 sm:pt-20">
        <Link to="/services" className="hero-eyebrow">← Technology Services</Link>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <span className="service-icon text-2xl">{service.icon}</span>
          <span className="service-tag">{service.category}</span>
        </div>
        <h1 className="section-title mt-3 max-w-3xl">{service.title}</h1>
        <p className="section-subtitle mt-3 max-w-3xl">{service.shortDesc}</p>
      </section>

      <main id="main-content" className="mx-auto max-w-7xl px-4 pb-20 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="ai-glass p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-slate-900">Overview</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{service.longDesc}</p>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">What we deliver</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-slate-600">
                  <FaCheckCircle className="mt-1 flex-shrink-0 text-[var(--it-blue)]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="ai-cta p-6">
            <p className="cta-kicker">Have a project in mind?</p>
            <h3 className="text-lg font-semibold text-white">Talk to our engineering team about {service.title.toLowerCase()}.</h3>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link to="/#contact" className="ai-btn-primary">
                Start a Project <FaArrowRight className="ml-2 inline" />
              </Link>
            </div>
          </div>
        </div>

        {relatedServices.length ? (
          <div className="mt-16">
            <h2 className="section-title">Related services</h2>
            <div className="services-grid mt-6">
              {relatedServices.map((item) => (
                <article key={item.slug} className="service-card">
                  <div className="service-card-top">
                    <span className="service-icon">{item.icon}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.shortDesc}</p>
                  <Link to={`/services/${item.slug}`}>
                    Learn more <FaArrowRight />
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

export default ServiceDetailPage;
