import { useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import {
  FaArrowRight,
  FaBrain,
  FaBriefcase,
  FaBuilding,
  FaChartLine,
  FaChevronLeft,
  FaChevronRight,
  FaCloud,
  FaCode,
  FaDatabase,
  FaHardHat,
  FaHospital,
  FaLaptopCode,
  FaLightbulb,
  FaLinkedin,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPaintBrush,
  FaPhoneAlt,
  FaGlobe,
  FaMobileAlt,
  FaRobot,
  FaRocket,
  FaSchool,
  FaUserGraduate,
  FaWhatsapp,
} from 'react-icons/fa';
import { SiDocker, SiMongodb, SiNodedotjs, SiPython, SiReact } from 'react-icons/si';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { toast } from 'sonner';
import { products } from '../../data/products';
import { getImageUrl } from '../../util/imageConfig';
import apiConfig from '../../util/apiConfig';
import { useSeo } from '../../util/useSeo';
import { sliderBreakpoints, teamSliderBreakpoints, sliderAutoplay } from '../../util/sliderConfig';
import './home-modern.css';

const defaultServices = [
  { title: 'Web & Product Engineering', icon: <FaLaptopCode />, desc: 'Fast, scalable websites, portals, and SaaS products designed around your business workflows.', tag: 'Digital products', link: '/services/web-development' },
  { title: 'Mobile App Development', icon: <FaMobileAlt />, desc: 'Reliable cross-platform applications with intuitive experiences and production-ready architecture.', tag: 'iOS & Android', link: '/services/mobile-app-development' },
  { title: 'AI Automation', icon: <FaRobot />, desc: 'Practical AI assistants, workflow automation, chatbots, and intelligent business integrations.', tag: 'Applied AI', link: '/services/ai-machine-learning' },
  { title: 'Cloud & DevOps', icon: <FaCloud />, desc: 'Cloud infrastructure, deployment pipelines, monitoring, and performance-focused modernization.', tag: 'AWS & Oracle', link: '/services/cloud-solutions' },
  { title: 'Data & Analytics', icon: <FaDatabase />, desc: 'Actionable dashboards, reporting systems, and data solutions that improve decision-making.', tag: 'Business intelligence', link: '/services/data-analytics' },
  { title: 'UI/UX Design', icon: <FaPaintBrush />, desc: 'Research-driven interface design and design systems that reduce friction and build trust.', tag: 'Design & experience', link: '/services/ui-ux-design' },
];

const defaultTechnologies = [
  { name: 'React', icon: <SiReact /> },
  { name: 'Node.js', icon: <SiNodedotjs /> },
  { name: 'Python', icon: <SiPython /> },
  { name: 'AWS', icon: <FaCloud /> },
  { name: 'MongoDB', icon: <SiMongodb /> },
  { name: 'Docker', icon: <SiDocker /> },
];

const serviceIconMap: Record<string, ReactNode> = {
  web: <FaLaptopCode />,
  mobile: <FaMobileAlt />,
  ai: <FaRobot />,
  cloud: <FaCloud />,
  data: <FaDatabase />,
  talent: <FaBriefcase />,
};

const technologyIconMap: Record<string, ReactNode> = {
  react: <SiReact />,
  node: <SiNodedotjs />,
  python: <SiPython />,
  aws: <FaCloud />,
  mongodb: <SiMongodb />,
  docker: <SiDocker />,
};

const businessProof = [
  { value: '40+', label: 'Solutions delivered' },
  { value: '8+', label: 'Technology capabilities' },
  { value: '100%', label: 'Quality-assured delivery' },
  { value: 'End-to-end', label: 'Strategy to deployment' },
];

const heroStats = [
  { value: '8', label: 'Enterprise Products' },
  { value: '11', label: 'Technology Services' },
  { value: '5', label: 'Industries Served' },
];

const heroTracks = [
  { label: 'AI/ML Labs', icon: <FaBrain /> },
  { label: 'MERN Products', icon: <FaCode /> },
  { label: 'Cloud Deployments', icon: <FaCloud /> },
  { label: 'Enterprise Products', icon: <FaBriefcase /> },
];

const businessVerticals = [
  {
    title: 'Technology Services',
    icon: <FaLaptopCode />,
    desc: 'Custom software, web, mobile, and cloud engineering built around how your business actually runs.',
    chips: ['Custom Software', 'Web & Mobile', 'Cloud & DevOps', 'UI/UX'],
    link: '/services',
  },
  {
    title: 'AI Solutions',
    icon: <FaBrain />,
    desc: 'Practical AI systems — generative AI, chatbots, computer vision, and predictive models — built for production, not demos.',
    chips: ['Generative AI', 'AI Chatbots', 'Computer Vision', 'Predictive Analytics'],
    link: '/services#ai-solutions',
  },
  {
    title: 'Enterprise Products',
    icon: <FaBriefcase />,
    desc: 'Ready-built platforms — ERP, CRM, HRMS, and more — configurable to your operations instead of built from zero.',
    chips: ['School ERP', 'Hospital Management', 'CRM', 'HRMS'],
    link: '/products',
  },
  {
    title: 'Talent Solutions',
    icon: <FaUserGraduate />,
    desc: 'Internship programs, corporate training, and campus partnerships that build career-ready technical talent.',
    chips: ['Internships', 'Corporate Training', 'Campus Training', 'Placements'],
    link: '/talent',
  },
  {
    title: 'Digital Growth',
    icon: <FaChartLine />,
    desc: 'SEO, digital marketing, and branding support to help your technology reach the right audience.',
    chips: ['SEO', 'Digital Marketing', 'Branding'],
    link: '/services#digital-growth',
  },
];

const industries = [
  { label: 'Education', icon: <FaSchool />, link: '/products/school-erp' },
  { label: 'Healthcare', icon: <FaHospital />, link: '/products/hospital-management-system' },
  { label: 'Construction', icon: <FaHardHat />, link: '/products/construction-erp' },
  { label: 'Enterprise', icon: <FaBuilding />, link: '/services' },
  { label: 'Startups', icon: <FaRocket />, link: '/services/custom-software-development' },
];

const homepageProducts = products.filter((p) =>
  ['school-erp', 'hospital-management-system', 'construction-erp', 'crm', 'hrms', 'ai-chatbot-platform'].includes(p.slug)
);

const businessInterests = ['Software Development', 'Enterprise Products (ERP/CRM/HRMS)', 'Cloud & DevOps', 'AI Solutions', 'IT Staffing', 'Digital Marketing', 'Other'];
const studentInterests = ['Internship Program', 'Training Program', 'Campus Collaboration', 'Career Guidance'];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const CounterCard = ({ value, label, suffix = '' }: { value: number; label: string; suffix?: string }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let raf = 0;
    const duration = 1100;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return (
    <article className="ai-glass ai-hover p-5 text-center">
      <p className="text-3xl font-bold text-cyan-300">{count}{suffix}</p>
      <p className="mt-2 text-sm text-slate-300">{label}</p>
    </article>
  );
};

const Home = () => {
  const [activeProjectFilter, setActiveProjectFilter] = useState('All Projects');
  const [activeMentorCategory, setActiveMentorCategory] = useState('All');
  const [contactAudience, setContactAudience] = useState<'business' | 'student'>('business');
  const [inquiryForm, setInquiryForm] = useState({ fullName: '', email: '', phone: '', interest: businessInterests[0], message: '' });
  const [isSubmittingInquiry, setIsSubmittingInquiry] = useState(false);
  const [cmsStats, setCmsStats] = useState<any[]>([]);
  const [cmsProjects, setCmsProjects] = useState<any[]>([]);
  const [cmsServices, setCmsServices] = useState<any[]>([]);
  const [cmsTechnologies, setCmsTechnologies] = useState<any[]>([]);
  const [teamMembers, setTeamMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const projectSwiperRef = useRef<any>(null);
  const teamSwiperRef = useRef<any>(null);

  useSeo({
    title: 'FosterAI Technologies | AI, Software & Enterprise Solutions',
    description:
      'FosterAI Technologies is an AI-driven technology partner delivering custom software, AI solutions, cloud infrastructure, and enterprise products (ERP, CRM, HRMS) for businesses, institutions, and enterprises.',
    path: '/',
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const [statsRes, teamRes, projectsRes, servicesRes, technologiesRes] = await Promise.allSettled([
          fetch(`${apiConfig.apiBaseUrl}/cms/stats`),
          fetch(`${apiConfig.apiBaseUrl}/trainers`),
          fetch(`${apiConfig.apiBaseUrl}/cms/projects`),
          fetch(`${apiConfig.apiBaseUrl}/cms/services`),
          fetch(`${apiConfig.apiBaseUrl}/cms/technologies`),
        ]);
        if (statsRes.status === 'fulfilled' && statsRes.value.ok) {
          const data = await statsRes.value.json();
          setCmsStats(data.items || []);
        }
        if (teamRes.status === 'fulfilled' && teamRes.value.ok) {
          const data = await teamRes.value.json();
          setTeamMembers(data.trainers || []);
        }
        if (projectsRes.status === 'fulfilled' && projectsRes.value.ok) {
          const data = await projectsRes.value.json();
          setCmsProjects(data.items || []);
        }
        if (servicesRes.status === 'fulfilled' && servicesRes.value.ok) {
          const data = await servicesRes.value.json();
          setCmsServices(data.items || []);
        }
        if (technologiesRes.status === 'fulfilled' && technologiesRes.value.ok) {
          const data = await technologiesRes.value.json();
          setCmsTechnologies(data.items || []);
        }
      } catch (error) {
        console.error('Home data load failed:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const stats = useMemo(() => {
    return cmsStats.map((item) => ({
      value: Number(String(item.subtitle || '0').replace(/\D/g, '')) || 0,
      suffix: String(item.subtitle || '').replace(/[0-9]/g, '') || '+',
      label: item.title || 'Metric',
    }));
  }, [cmsStats]);

  const displayedServices = useMemo(() => {
    const mapped = cmsServices.map((item) => ({
      title: item.title || 'Technology Service',
      tag: item.subtitle || 'IT service',
      desc: item.description || 'Service details coming soon.',
      icon: serviceIconMap[String(item.category || '').toLowerCase()] || <FaCode />,
      link: '/services',
    }));
    return mapped.length ? mapped : defaultServices;
  }, [cmsServices]);

  const displayedTechnologies = useMemo(() => {
    const mapped = cmsTechnologies.map((item) => {
      const key = String(item.category || item.title || '').toLowerCase().replace(/[^a-z]/g, '');
      return {
        name: item.title || 'Technology',
        icon: technologyIconMap[key] || <FaCode />,
      };
    });
    return mapped.length ? mapped : defaultTechnologies;
  }, [cmsTechnologies]);
  const projectFilters = ['All Projects', 'AI/ML', 'MERN Stack', 'Cloud', 'Data Analytics'];

  const projects = useMemo(() => {
    const mapped = cmsProjects.map((item) => ({
      id: item._id,
      title: item.title || 'Project',
      description: item.description || 'Project details coming soon.',
      tech: (item.subtitle || '').split(',').map((tag: string) => tag.trim()).filter(Boolean),
      category: item.category || 'All Projects',
      image: item.image ? getImageUrl(item.image) : '',
      cta: item?.meta?.cta || 'Case Study',
      link: item.link || '#',
    }));
    return mapped;
  }, [cmsProjects]);

  const filteredProjects = useMemo(() => {
    if (activeProjectFilter === 'All Projects') return projects;
    return projects.filter((project) => (project.category || '').toLowerCase().includes(activeProjectFilter.toLowerCase()));
  }, [projects, activeProjectFilter]);
  const visibleProjects = filteredProjects.length ? filteredProjects : projects;

  const mentorCategories = ['All', 'AI Engineers', 'MERN Stack Engineers', 'Cloud Experts', 'Career Coaches'];
  const filteredMentors = useMemo(() => {
    if (activeMentorCategory === 'All') return teamMembers;
    const keywordMap: Record<string, string[]> = {
      'AI Engineers': ['ai', 'ml', 'machine learning'],
      'MERN Stack Engineers': ['mern', 'react', 'node', 'full stack'],
      'Cloud Experts': ['cloud', 'aws', 'devops'],
      'Career Coaches': ['career', 'mentor', 'coach', 'hr'],
    };
    const keywords = keywordMap[activeMentorCategory] || [];
    return teamMembers.filter((member: any) => {
      const hay = `${member.trainer_expertise || ''} ${member.trainer_description || ''}`.toLowerCase();
      return keywords.some((k) => hay.includes(k));
    });
  }, [teamMembers, activeMentorCategory]);

  const onAudienceChange = (audience: 'business' | 'student') => {
    setContactAudience(audience);
    setInquiryForm((s) => ({ ...s, interest: audience === 'business' ? businessInterests[0] : studentInterests[0] }));
  };

  const onSubmitInquiry = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmittingInquiry(true);
    try {
      const payload = {
        name: inquiryForm.fullName,
        email: inquiryForm.email,
        subject: inquiryForm.interest,
        message: `[${contactAudience === 'business' ? 'Business Inquiry' : 'Student/Internship Inquiry'}]\n${inquiryForm.message}\nPhone: ${inquiryForm.phone}`,
      };
      const res = await fetch(`${apiConfig.apiBaseUrl}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Failed');
      setInquiryForm({ fullName: '', email: '', phone: '', interest: contactAudience === 'business' ? businessInterests[0] : studentInterests[0], message: '' });
      toast.success('Message sent successfully. Our team will contact you soon.');
    } catch (error) {
      console.error('Inquiry submit failed', error);
      toast.error('Unable to send inquiry. Please try again.');
    } finally {
      setIsSubmittingInquiry(false);
    }
  };

  return (
    <div className="ai-page min-h-screen">
      <div className="ai-noise" />
      <div className="ai-grid" />
      <Navbar />

      <section id="home" className="hero-section section-anchor relative overflow-hidden border-b border-cyan-900/40 px-4 pb-14 pt-16 sm:px-8 lg:pb-20 lg:pt-20">
        <div className="hero-ambient hero-ambient-one" />
        <div className="hero-ambient hero-ambient-two" />
        <div className="mx-auto max-w-7xl">
          <div className="hero-layout grid items-center gap-10 lg:grid-cols-[1.03fr_0.97fr]">
            <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="hero-copy">
              <p className="hero-eyebrow">
                AI, cloud, software, and enterprise product engineering
              </p>
              <h1 className="hero-title mt-5">
                AI-Powered Technology Solutions for the Modern Enterprise
              </h1>
              <p className="hero-subtitle mt-6">
                From custom software and AI automation to cloud infrastructure and enterprise products like ERP,
                CRM, and HRMS — FosterAI helps businesses, institutions, and enterprises build technology that scales.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contact" className="ai-btn-primary">
                  Start a Project <FaArrowRight className="ml-2 inline" />
                </a>
                <Link to="/products" className="ai-btn-secondary">Explore Our Products</Link>
              </div>
              <div className="hero-stats mt-9">
                {heroStats.map((item) => (
                  <div key={item.label} className="hero-stat-card">
                    <span>{item.value}</span>
                    <p>{item.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="hero-visual">
              <div className="hero-product-card">
                <div className="hero-card-topline">
                  <span>FosterAI Delivery Studio</span>
                  <span>Systems online</span>
                </div>
                <div className="hero-image-stage">
                  <div className="hero-dashboard-window" role="img" aria-label="Sample enterprise operations dashboard showing module status, activity, and delivery health">
                    <div className="hero-dashboard-titlebar">
                      <span className="hero-code-dot hero-code-dot-red" />
                      <span className="hero-code-dot hero-code-dot-amber" />
                      <span className="hero-code-dot hero-code-dot-green" />
                      <span className="hero-code-filename">FosterAI Ops Dashboard</span>
                    </div>
                    <div className="hero-dashboard-body">
                      <div className="hero-dashboard-kpis">
                        <div className="hero-dashboard-kpi"><span>24</span><p>Active Modules</p></div>
                        <div className="hero-dashboard-kpi"><span>98%</span><p>SLA Compliance</p></div>
                        <div className="hero-dashboard-kpi"><span>6</span><p>Open Tickets</p></div>
                      </div>
                      <div className="hero-dashboard-chart">
                        <span className="hero-dashboard-bar h-[38px]" />
                        <span className="hero-dashboard-bar h-[58px]" />
                        <span className="hero-dashboard-bar h-[46px]" />
                        <span className="hero-dashboard-bar h-[74px]" />
                        <span className="hero-dashboard-bar h-[54px]" />
                        <span className="hero-dashboard-bar hero-dashboard-bar-active h-[86px]" />
                        <span className="hero-dashboard-bar h-[64px]" />
                      </div>
                      <div className="hero-dashboard-table">
                        <div className="hero-dashboard-row">
                          <span>CRM</span>
                          <span className="hero-dashboard-status hero-dashboard-status-good">Synced</span>
                        </div>
                        <div className="hero-dashboard-row">
                          <span>HRMS Payroll</span>
                          <span className="hero-dashboard-status hero-dashboard-status-good">Completed</span>
                        </div>
                        <div className="hero-dashboard-row">
                          <span>Support Desk</span>
                          <span className="hero-dashboard-status hero-dashboard-status-pending">6 Open</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="hero-track-grid">
                  {heroTracks.map((item, index) => (
                    <motion.div
                      key={item.label}
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 3, repeat: Infinity, delay: index * 0.18 }}
                      className="hero-track-pill"
                    >
                      <span>{item.icon}</span>
                      <p>{item.label}</p>
                    </motion.div>
                  ))}
                </div>
                <div className="hero-copilot-panel">
                  <span><FaRobot /></span>
                  <div>
                    <p>AI delivery intelligence</p>
                    <strong>Automate repetitive workflows, connect business data, and scale delivery.</strong>
                  </div>
                </div>
              </div>
              <div className="hero-floating-note">
                <span><FaBriefcase /></span>
                <div>
                  <p>Production-ready delivery</p>
                  <strong>Strategy, engineering, quality assurance, and cloud deployment.</strong>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <main id="main-content" className="space-y-16 px-4 py-14 sm:space-y-20 sm:px-8 sm:py-16">
        <section id="verticals" className="section-anchor mx-auto max-w-7xl">
          <p className="section-kicker">What We Do</p>
          <h2 className="section-title mt-3">Five Ways We Help You Build, Scale, and Grow</h2>
          <p className="section-subtitle mt-3 max-w-3xl">
            From engineering to enterprise products to technical talent — explore the FosterAI capability that
            matches what you need.
          </p>
          <div className="verticals-grid mt-8">
            {businessVerticals.map((vertical, index) => (
              <Link key={vertical.title} to={vertical.link} className="vertical-card ai-hover">
                <span className="vertical-index">{String(index + 1).padStart(2, '0')}</span>
                <span className="service-icon">{vertical.icon}</span>
                <h3>{vertical.title}</h3>
                <p>{vertical.desc}</p>
                <div className="vertical-chip-row">
                  {vertical.chips.map((chip) => (
                    <span key={chip} className="vertical-chip">{chip}</span>
                  ))}
                </div>
                <span className="vertical-link">
                  Explore <FaArrowRight />
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-slate-300">
            Not sure where to start? <a href="#contact" className="font-semibold text-cyan-300 hover:text-cyan-200">Talk to us →</a>
          </p>
        </section>

        <section id="services" className="section-anchor mx-auto max-w-7xl">
          <div className="services-intro">
            <div>
              <p className="section-kicker">Technology Services</p>
              <motion.h2 variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="section-title mt-3">
                Technology that solves real business problems
              </motion.h2>
            </div>
            <motion.p variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="section-subtitle max-w-2xl">
              From the first product decision to launch and ongoing improvement, our teams combine modern engineering with practical business thinking.
            </motion.p>
          </div>
          <div className="services-grid">
            {displayedServices.map((service, index) => (
              <motion.article key={service.title} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="service-card">
                <div className="service-card-top">
                  <span className="service-icon">{service.icon}</span>
                  <span className="service-index">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <span className="service-tag">{service.tag}</span>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <Link to={service.link || '/services'}>
                  Learn more <FaArrowRight />
                </Link>
              </motion.article>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Link to="/services" className="ai-btn-secondary">View All Services</Link>
          </div>
        </section>

        <section id="products" className="section-anchor mx-auto max-w-7xl">
          <div className="services-intro">
            <div>
              <p className="section-kicker">Enterprise Products</p>
              <motion.h2 variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="section-title mt-3">
                Platforms we own — configured to run your operations
              </motion.h2>
            </div>
            <motion.p variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="section-subtitle max-w-2xl">
              Beyond custom development, FosterAI builds and maintains a portfolio of ready enterprise products —
              proven across real deployments and configurable to your workflows.
            </motion.p>
          </div>
          <div className="services-grid">
            {homepageProducts.map((product, index) => (
              <motion.article key={product.slug} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="service-card">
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
              </motion.article>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Link to="/products" className="ai-btn-secondary">View All 8 Products</Link>
          </div>
        </section>

        <section className="technology-band mx-auto max-w-7xl" aria-label="Technology stack">
          <div className="technology-copy">
            <span>Built with modern technology</span>
            <p>Reliable tools selected for performance, maintainability, and scale.</p>
          </div>
          <div className="technology-list">
            {displayedTechnologies.map((technology) => (
              <div key={technology.name} className="technology-item">
                {technology.icon}
                <span>{technology.name}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="proof-band mx-auto max-w-7xl">
          {businessProof.map((item) => (
            <div key={item.label} className="proof-item">
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </section>

        <section id="about" className="section-anchor mx-auto max-w-7xl">
          <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="section-kicker">About FosterAI</p>
              <h2 className="section-title mt-3">Engineering Software, AI & Digital Products for Growing Enterprises</h2>
            </div>
          </motion.div>
          <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="about-panel p-6 sm:p-8">
            <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="section-subtitle max-w-3xl">
                  FosterAI Technologies is a technology company delivering custom software, AI solutions, cloud
                  infrastructure, and enterprise products for businesses, institutions, and enterprises — and
                  building career-ready technical talent through our internship and training programs.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {['Enterprise-Grade Delivery', 'AI-First Engineering', 'Owned Product IP', 'Dedicated Technical Teams'].map((item) => (
                    <span key={item} className="about-pill">{item}</span>
                  ))}
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <article className="ai-glass ai-hover p-5">
                    <p className="mb-2 inline-flex items-center gap-2 text-cyan-300"><FaLightbulb /> Mission</p>
                    <p className="text-sm leading-7 text-slate-300">To help businesses and institutions solve real operational problems through practical, production-ready software, AI, and cloud engineering.</p>
                  </article>
                  <article className="ai-glass ai-hover p-5">
                    <p className="mb-2 inline-flex items-center gap-2 text-cyan-300"><FaBrain /> Vision</p>
                    <p className="text-sm leading-7 text-slate-300">To build a technology ecosystem — spanning enterprise products, AI solutions, and skilled technical talent — that powers the next generation of digital businesses.</p>
                  </article>
                </div>
              </div>
              <div className="about-timeline">
                {[
                  { title: 'Discover', text: 'Understand the problem, the users, and the right scope before writing code.' },
                  { title: 'Build', text: 'Engineer and ship production-ready systems with real quality reviews.' },
                  { title: 'Scale', text: 'Support, iterate, and grow the solution alongside your business.' },
                ].map((item) => (
                  <div key={item.title} className="about-step">
                    <p className="text-sm font-semibold text-cyan-200">{item.title}</p>
                    <p className="mt-1 text-xs leading-6 text-slate-300">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((item) => (
              <CounterCard key={item.label} value={item.value} label={item.label} suffix={item.suffix} />
            ))}
          </div>
        </section>

        <section className="section-anchor mx-auto max-w-7xl">
          <p className="section-kicker">Industries We Serve</p>
          <h2 className="section-title mt-3">Built for the sectors that need reliable, tailored software</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-5">
            {industries.map((industry) => (
              <Link key={industry.label} to={industry.link} className="ai-glass ai-hover flex flex-col items-center gap-2 p-5 text-center">
                <span className="service-icon">{industry.icon}</span>
                <p className="text-sm font-semibold text-slate-900">{industry.label}</p>
              </Link>
            ))}
          </div>
        </section>

        <section id="projects" className="section-anchor section-divider relative mx-auto max-w-7xl overflow-hidden rounded-2xl border border-cyan-900/40 px-6 py-10 sm:px-10">
          <div className="project-bg-glow" />
          <motion.h2 variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="section-title relative">
            Selected Work & Delivery Case Studies
          </motion.h2>
          <motion.p variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="section-subtitle relative mt-3 max-w-3xl">
            Real-world products, operational systems, and AI solutions designed to turn business requirements into dependable digital experiences.
          </motion.p>
          <div className="relative mt-6 flex flex-wrap gap-2">
            {projectFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveProjectFilter(filter)}
                className={`filter-tab ${activeProjectFilter === filter ? 'filter-tab-active' : ''}`}
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="relative mt-8">
            <div className="mb-4 flex items-center justify-end gap-2">
              <button type="button" className="slider-nav-btn" aria-label="Previous projects" onClick={() => projectSwiperRef.current?.slidePrev()}>
                <FaChevronLeft />
              </button>
              <button type="button" className="slider-nav-btn" aria-label="Next projects" onClick={() => projectSwiperRef.current?.slideNext()}>
                <FaChevronRight />
              </button>
            </div>
            <Swiper
              modules={[Autoplay, Pagination]}
              onSwiper={(swiper) => { projectSwiperRef.current = swiper; }}
              autoplay={sliderAutoplay}
              loop
              speed={900}
              spaceBetween={24}
              slidesPerView={1}
              allowTouchMove
              grabCursor
              watchOverflow
              pagination={{ clickable: true }}
              className="custom-scrollbar py-4"
              breakpoints={sliderBreakpoints}
            >
              {visibleProjects.map((project) => (
                <SwiperSlide key={project.id} className="!h-auto">
                  <article className="ai-glass ai-hover overflow-hidden rounded-xl p-4">
                    {project.image ? (
                      <img src={project.image} alt={project.title} loading="lazy" decoding="async" className="h-44 w-full rounded-xl object-cover" />
                    ) : (
                      <div className="flex h-44 w-full items-center justify-center rounded-xl border border-cyan-900/40 bg-slate-900/60 text-xs text-slate-400">Project Screenshot</div>
                    )}
                    <h3 className="mt-4 text-lg font-semibold text-white">{project.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-300">{project.description}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {(project.tech.length ? project.tech : ['Technology']).slice(0, 4).map((tag: string) => (
                        <span key={tag} className="rounded-full border border-cyan-900/40 bg-slate-900/60 px-2 py-1 text-[11px] text-slate-200">{tag}</span>
                      ))}
                    </div>
                    <a href={project.link} target="_blank" rel="noreferrer" className="link-arrow-hover mt-4 inline-flex items-center text-sm font-semibold text-cyan-300 hover:text-cyan-200">
                      {project.cta} <FaArrowRight className="ml-1" />
                    </a>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>

        <section id="team" className="section-anchor section-divider mx-auto max-w-7xl">
          <motion.h2 variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="section-title">
            Meet Our Team
          </motion.h2>
          <motion.p variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="section-subtitle mt-3 max-w-3xl">
            The engineers, architects, and industry professionals driving delivery and innovation at FosterAI.
          </motion.p>
          <div className="mt-4 flex flex-wrap gap-2">
            {mentorCategories.map((category) => (
              <button key={category} type="button" onClick={() => setActiveMentorCategory(category)} className={`filter-tab ${activeMentorCategory === category ? 'filter-tab-active' : ''}`}>
                {category}
              </button>
            ))}
          </div>
          {loading ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((key) => <div key={key} className="skeleton-card h-72 rounded-2xl" />)}
            </div>
          ) : (
            <div className="mt-8">
              <div className="mb-4 flex items-center justify-end gap-2">
                <button type="button" className="slider-nav-btn" aria-label="Previous team" onClick={() => teamSwiperRef.current?.slidePrev()}>
                  <FaChevronLeft />
                </button>
                <button type="button" className="slider-nav-btn" aria-label="Next team" onClick={() => teamSwiperRef.current?.slideNext()}>
                  <FaChevronRight />
                </button>
              </div>
              <Swiper
                modules={[Autoplay, Pagination]}
                onSwiper={(swiper) => { teamSwiperRef.current = swiper; }}
                autoplay={sliderAutoplay}
                loop
                speed={900}
                spaceBetween={24}
                slidesPerView={1}
                allowTouchMove
                grabCursor
                watchOverflow
                pagination={{ clickable: true }}
                className="custom-scrollbar py-4"
                breakpoints={teamSliderBreakpoints}
              >
                {(filteredMentors.length ? filteredMentors : teamMembers).map((member: any) => (
                  <SwiperSlide key={member._id} className="!h-auto">
                    <article className="team-member-card ai-glass ai-hover mx-auto h-full w-full max-w-[340px] overflow-hidden rounded-2xl">
                      <div className="border-b border-cyan-900/40 px-5 py-3 text-center">
                        <h3 className="text-lg font-semibold text-white">{member.trainer_name}</h3>
                      </div>
                      <div className="team-member-image-wrap overflow-hidden border-b border-cyan-900/50">
                        {member.trainer_image ? <img src={getImageUrl(member.trainer_image?.replace(/\\/g, '/'))} alt={member.trainer_name} loading="lazy" decoding="async" className="team-member-image h-full w-full object-cover" /> : null}
                      </div>
                      <div className="team-member-content p-5">
                        <p className="text-xs text-cyan-300">{member.trainer_role || member.trainer_expertise}</p>
                        <p className="mt-2 text-xs text-slate-400">{member.trainer_experience ? `${member.trainer_experience} years experience` : ''}</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {String(member.trainer_expertise || '').split(',').filter(Boolean).slice(0, 3).map((tag: string) => (
                            <span key={tag} className="rounded-full border border-cyan-900/40 bg-slate-900/60 px-2 py-1 text-[11px] text-slate-200">{tag.trim()}</span>
                          ))}
                        </div>
                        {member.trainer_linkedin_url ? (
                          <a href={member.trainer_linkedin_url} target="_blank" rel="noreferrer" aria-label={`${member.trainer_name} LinkedIn profile`} className="team-linkedin-btn mt-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-cyan-700/40 bg-slate-900/70 text-cyan-300 transition hover:border-cyan-400/60 hover:text-cyan-200">
                            <FaLinkedin />
                          </a>
                        ) : null}
                      </div>
                    </article>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          )}
        </section>

        <section className="section-anchor section-divider mx-auto max-w-7xl">
          <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="ai-glass grid gap-6 p-8 sm:p-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
            <div>
              <p className="section-kicker">Talent Solutions</p>
              <h2 className="section-title mt-3">Building career-ready technical talent</h2>
              <p className="section-subtitle mt-3 max-w-2xl">
                Alongside our delivery work, FosterAI runs internship, corporate training, and campus training
                programs — a real vertical of our business, not the whole of it.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {['Internship Programs', 'Corporate Training', 'Campus Training', 'Placement Support'].map((item) => (
                  <span key={item} className="about-pill">{item}</span>
                ))}
              </div>
            </div>
            <div className="flex flex-col items-start gap-3 lg:items-end">
              <Link to="/talent" className="ai-btn-primary">
                Explore Talent Solutions <FaArrowRight className="ml-2 inline" />
              </Link>
            </div>
          </motion.div>
        </section>

        <section className="section-anchor section-divider mx-auto max-w-7xl">
          <motion.article variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="ai-cta p-8 sm:p-12">
            <p className="cta-kicker">Let's build what's next</p>
            <h2 className="section-title">Have a technology challenge? Let's build the solution.</h2>
            <p className="mt-4 max-w-3xl text-slate-300">Partner with FosterAI for software development, AI solutions, cloud infrastructure, enterprise products, and technical talent.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#contact" className="ai-btn-primary">Book a Consultation <FaArrowRight className="ml-2 inline" /></a>
              <a href="#projects" className="ai-btn-secondary">Explore Our Work</a>
            </div>
          </motion.article>
        </section>

        <section id="contact" className="section-anchor section-divider mx-auto max-w-7xl">
          <div className="contact-shell grid gap-6 rounded-2xl p-6 sm:p-8 lg:grid-cols-2">
            <div>
              <h2 className="section-title">Let's Build Your Next Technology Solution</h2>
              <p className="section-subtitle mt-4 max-w-3xl">
                Whether you're a business seeking software, AI, or cloud solutions, an institution exploring
                enterprise products, or a student looking for an internship — our team is ready to help.
              </p>
              <div className="mt-6 grid gap-3">
                <div className="contact-info-card"><FaPhoneAlt className="text-cyan-300" /> <span>+91 9582273806</span></div>
                <div className="contact-info-card"><FaEnvelope className="text-cyan-300" /> <span>fosterai.tech@gmail.com, rohitcrk1@gmail.com</span></div>
                <div className="contact-info-card"><FaGlobe className="text-cyan-300" /> <span>www.fosterai.in</span></div>
                <div className="contact-info-card"><FaMapMarkerAlt className="text-cyan-300" /> <span>Greater Noida, India</span></div>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {['Solution Planning', 'Modern Engineering', 'Quality Reviews', 'Deployment Support'].map((item) => (
                  <span key={item} className="trust-badge">{item}</span>
                ))}
              </div>
            </div>
            <form onSubmit={onSubmitInquiry} className="ai-glass p-5 sm:p-6">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  aria-pressed={contactAudience === 'business'}
                  onClick={() => onAudienceChange('business')}
                  className={`filter-tab ${contactAudience === 'business' ? 'filter-tab-active' : ''}`}
                >
                  Business Inquiry
                </button>
                <button
                  type="button"
                  aria-pressed={contactAudience === 'student'}
                  onClick={() => onAudienceChange('student')}
                  className={`filter-tab ${contactAudience === 'student' ? 'filter-tab-active' : ''}`}
                >
                  Student & Internship
                </button>
              </div>
              <h3 className="mt-4 text-xl font-semibold text-white">
                {contactAudience === 'business' ? 'Project & Consultation Enquiry' : 'Internship & Training Enquiry'}
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                {contactAudience === 'business'
                  ? 'Tell us about your project and our team will get back within one business day.'
                  : 'Looking for an internship or training program? Tell us a bit about yourself.'}
              </p>
              <div className="mt-4 grid gap-3">
                <input aria-label="Full Name" className="contact-input" placeholder="Full Name" value={inquiryForm.fullName} onChange={(e) => setInquiryForm((s) => ({ ...s, fullName: e.target.value }))} required />
                <input aria-label="Email Address" className="contact-input" type="email" placeholder="Email Address" value={inquiryForm.email} onChange={(e) => setInquiryForm((s) => ({ ...s, email: e.target.value }))} required />
                <input aria-label="Phone Number" className="contact-input" placeholder="Phone Number" value={inquiryForm.phone} onChange={(e) => setInquiryForm((s) => ({ ...s, phone: e.target.value }))} required />
                <select aria-label="I'm interested in" className="contact-input" value={inquiryForm.interest} onChange={(e) => setInquiryForm((s) => ({ ...s, interest: e.target.value }))}>
                  {(contactAudience === 'business' ? businessInterests : studentInterests).map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
                <textarea aria-label="Message" className="contact-input" rows={4} placeholder="Message" value={inquiryForm.message} onChange={(e) => setInquiryForm((s) => ({ ...s, message: e.target.value }))} required />
                <button type="submit" disabled={isSubmittingInquiry} className="ai-btn-primary w-full">{isSubmittingInquiry ? 'Sending...' : 'Send Inquiry'}</button>
                {contactAudience === 'student' ? (
                  <p className="text-center text-xs text-slate-400">
                    Prefer to browse programs first? Visit our <Link to="/talent" className="text-cyan-300 hover:text-cyan-200">Talent Solutions</Link> page.
                  </p>
                ) : null}
              </div>
            </form>
          </div>
        </section>
      </main>

      <a href="https://wa.me/919582273806" target="_blank" rel="noreferrer" className="fixed bottom-6 right-6 z-40 inline-flex items-center rounded-full bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg">
        <FaWhatsapp className="mr-2" /> WhatsApp
      </a>
      <Footer />
    </div>
  );
};

export default Home;
