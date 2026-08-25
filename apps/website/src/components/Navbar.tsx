import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaArrowRight, FaChevronDown } from 'react-icons/fa';
import { services } from '../data/services';
import { products } from '../data/products';
import InternshipApplicationModal from './InternshipApplicationModal';
import logoImage from '../assets/logo.png';

const anchorLinks = [
  { id: 'home', label: 'Home', hash: '#home' },
  { id: 'about', label: 'About', hash: '#about' },
  { id: 'team', label: 'Team', hash: '#team' },
];

const servicesQuickLinks = services.slice(0, 6);
const productsQuickLinks = products.slice(0, 6);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [activeAnchor, setActiveAnchor] = useState('home');
  const [isInternshipModalOpen, setIsInternshipModalOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const closeMobileMenu = () => {
    setIsOpen(false);
    setOpenDropdown(null);
  };

  useEffect(() => {
    if (!isHome) return;
    const handleScroll = () => {
      const scrollY = window.scrollY + 120;
      for (const link of [...anchorLinks, { id: 'contact', label: 'Contact', hash: '#contact' }]) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const start = el.offsetTop;
        const end = start + el.offsetHeight;
        if (scrollY >= start && scrollY < end) {
          setActiveAnchor(link.id);
          break;
        }
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  const isRouteActive = (base: string) => location.pathname === base || location.pathname.startsWith(`${base}/`);

  return (
    <>
      <a
        href="#main-content"
        className="skip-to-content fixed left-3 top-3 z-[100] -translate-y-24 rounded-md bg-[#1463ff] px-4 py-2 text-sm font-semibold text-white transition-transform focus:translate-y-0"
      >
        Skip to main content
      </a>
      <nav className="site-navbar sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="container mx-auto p-4 sm:px-8 md:px-10 lg:flex lg:items-center lg:justify-between lg:px-8">
          <div className="flex justify-between">
            <Link to="/" className="flex items-center gap-2" onClick={closeMobileMenu}>
              <img src={logoImage} alt="FosterAI Technologies" className="h-12 w-auto" />
            </Link>
            <button
              className="text-slate-950 lg:hidden"
              onClick={() => setIsOpen((v) => !v)}
              aria-label="Toggle navigation"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>

          <div className={`lg:flex items-center ${isOpen ? 'block' : 'hidden'}`}>
            <div className="flex flex-col lg:flex-row lg:ml-auto lg:items-center">
              <Link
                to={isHome ? '#home' : '/#home'}
                onClick={closeMobileMenu}
                className={`nav-underline relative px-3 py-3 lg:py-2 text-left text-sm font-medium transition ${
                  isHome && activeAnchor === 'home' ? 'nav-active text-[#0b46c4]' : 'text-slate-700 hover:text-[#0b46c4]'
                }`}
              >
                Home
              </Link>

              <div
                className="relative"
                onMouseEnter={() => setOpenDropdown('services')}
                onMouseLeave={() => setOpenDropdown((v) => (v === 'services' ? null : v))}
              >
                <div className="flex items-center">
                  <Link
                    to="/services"
                    onClick={closeMobileMenu}
                    className={`nav-underline relative px-3 py-3 lg:py-2 text-left text-sm font-medium transition ${
                      isRouteActive('/services') ? 'nav-active text-[#0b46c4]' : 'text-slate-700 hover:text-[#0b46c4]'
                    }`}
                  >
                    Services
                  </Link>
                  <button
                    type="button"
                    aria-label="Toggle services menu"
                    className="text-slate-400 lg:hidden"
                    onClick={() => setOpenDropdown((v) => (v === 'services' ? null : 'services'))}
                  >
                    <FaChevronDown className={`text-xs transition-transform ${openDropdown === 'services' ? 'rotate-180' : ''}`} />
                  </button>
                </div>
                <div className={`nav-dropdown ${openDropdown === 'services' ? 'nav-dropdown-open block' : 'hidden'} lg:absolute lg:left-0 lg:top-full lg:block lg:w-80`}>
                  <p className="nav-dropdown-label">Popular Services</p>
                  {servicesQuickLinks.map((service) => (
                    <Link key={service.slug} to={`/services/${service.slug}`} onClick={closeMobileMenu} className="nav-dropdown-link">
                      <span className="nav-dropdown-link-icon">{service.icon}</span>
                      <span>{service.title}</span>
                    </Link>
                  ))}
                  <Link to="/services" onClick={closeMobileMenu} className="nav-dropdown-link nav-dropdown-link-all">
                    View All Services <FaArrowRight className="ml-1 inline text-xs" />
                  </Link>
                </div>
              </div>

              <div
                className="relative"
                onMouseEnter={() => setOpenDropdown('products')}
                onMouseLeave={() => setOpenDropdown((v) => (v === 'products' ? null : v))}
              >
                <div className="flex items-center">
                  <Link
                    to="/products"
                    onClick={closeMobileMenu}
                    className={`nav-underline relative px-3 py-3 lg:py-2 text-left text-sm font-medium transition ${
                      isRouteActive('/products') ? 'nav-active text-[#0b46c4]' : 'text-slate-700 hover:text-[#0b46c4]'
                    }`}
                  >
                    Products
                  </Link>
                  <button
                    type="button"
                    aria-label="Toggle products menu"
                    className="text-slate-400 lg:hidden"
                    onClick={() => setOpenDropdown((v) => (v === 'products' ? null : 'products'))}
                  >
                    <FaChevronDown className={`text-xs transition-transform ${openDropdown === 'products' ? 'rotate-180' : ''}`} />
                  </button>
                </div>
                <div className={`nav-dropdown ${openDropdown === 'products' ? 'nav-dropdown-open block' : 'hidden'} lg:absolute lg:left-0 lg:top-full lg:block lg:w-80`}>
                  <p className="nav-dropdown-label">Popular Products</p>
                  {productsQuickLinks.map((product) => (
                    <Link key={product.slug} to={`/products/${product.slug}`} onClick={closeMobileMenu} className="nav-dropdown-link">
                      <span className="nav-dropdown-link-icon">{product.icon}</span>
                      <span>{product.title}</span>
                    </Link>
                  ))}
                  <Link to="/products" onClick={closeMobileMenu} className="nav-dropdown-link nav-dropdown-link-all">
                    View All Products <FaArrowRight className="ml-1 inline text-xs" />
                  </Link>
                </div>
              </div>

              <Link
                to={isHome ? '#team' : '/#team'}
                onClick={closeMobileMenu}
                className={`nav-underline relative px-3 py-3 lg:py-2 text-left text-sm font-medium transition ${
                  isHome && activeAnchor === 'team' ? 'nav-active text-[#0b46c4]' : 'text-slate-700 hover:text-[#0b46c4]'
                }`}
              >
                Team
              </Link>

              <Link
                to="/talent"
                onClick={closeMobileMenu}
                className={`nav-underline relative px-3 py-3 lg:py-2 text-left text-sm font-medium transition ${
                  isRouteActive('/talent') ? 'nav-active text-[#0b46c4]' : 'text-slate-700 hover:text-[#0b46c4]'
                }`}
              >
                Talent & Careers
              </Link>

              <Link
                to="/blog"
                onClick={closeMobileMenu}
                className={`nav-underline relative px-3 py-3 lg:py-2 text-left text-sm font-medium transition ${
                  isRouteActive('/blog') ? 'nav-active text-[#0b46c4]' : 'text-slate-700 hover:text-[#0b46c4]'
                }`}
              >
                Blog
              </Link>

              <Link
                to={isHome ? '#about' : '/#about'}
                onClick={closeMobileMenu}
                className={`nav-underline relative px-3 py-3 lg:py-2 text-left text-sm font-medium transition ${
                  isHome && activeAnchor === 'about' ? 'nav-active text-[#0b46c4]' : 'text-slate-700 hover:text-[#0b46c4]'
                }`}
              >
                About
              </Link>

              <Link
                to={isHome ? '#contact' : '/#contact'}
                onClick={closeMobileMenu}
                className={`nav-underline relative px-3 py-3 lg:py-2 text-left text-sm font-medium transition ${
                  isHome && activeAnchor === 'contact' ? 'nav-active text-[#0b46c4]' : 'text-slate-700 hover:text-[#0b46c4]'
                }`}
              >
                Contact
              </Link>
            </div>
            <button
              type="button"
              onClick={() => {
                closeMobileMenu();
                setIsInternshipModalOpen(true);
              }}
              className="ai-btn-secondary mt-3 lg:ml-4 lg:mt-0"
            >
              Apply for Internship
            </button>
            <Link
              to={isHome ? '#contact' : '/#contact'}
              onClick={closeMobileMenu}
              className="ai-btn-primary mt-3 lg:ml-3 lg:mt-0"
            >
              Start a Project <FaArrowRight className="ml-2 inline" />
            </Link>
          </div>
        </div>
      </nav>
      <InternshipApplicationModal isOpen={isInternshipModalOpen} onClose={() => setIsInternshipModalOpen(false)} />
    </>
  );
};

export default Navbar;
