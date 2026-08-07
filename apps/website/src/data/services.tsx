import type { ReactNode } from 'react';
import {
  FaLaptopCode,
  FaMobileAlt,
  FaPaintBrush,
  FaPlug,
  FaBrain,
  FaChartLine,
  FaCloud,
  FaServer,
  FaUsersCog,
  FaHeadset,
  FaLightbulb,
} from 'react-icons/fa';

export interface ServiceItem {
  slug: string;
  title: string;
  category: string;
  icon: ReactNode;
  shortDesc: string;
  longDesc: string;
  features: string[];
}

export const services: ServiceItem[] = [
  {
    slug: 'custom-software-development',
    title: 'Custom Software Development',
    category: 'Software Engineering',
    icon: <FaLaptopCode />,
    shortDesc: 'Bespoke platforms and internal systems engineered around your exact business workflows.',
    longDesc:
      'We design and build custom software from the ground up — internal tools, customer-facing platforms, and multi-tenant SaaS products — engineered to match how your business actually operates instead of forcing you into a generic template.',
    features: [
      'Requirement discovery & solution architecture',
      'Scalable, maintainable codebases with documented APIs',
      'Legacy system modernization and re-platforming',
      'Dedicated QA and release management',
    ],
  },
  {
    slug: 'web-development',
    title: 'Web Development',
    category: 'Software Engineering',
    icon: <FaLaptopCode />,
    shortDesc: 'Fast, secure, SEO-ready websites, portals, and web applications.',
    longDesc:
      'From marketing websites to complex customer and admin portals, we build responsive, performance-tuned web applications using modern frameworks, with a clear path from staging to production.',
    features: [
      'Corporate websites and dynamic web portals',
      'React / Node.js single-page and server-rendered apps',
      'CMS-driven content architecture',
      'Performance, accessibility, and SEO optimization',
    ],
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    category: 'Software Engineering',
    icon: <FaMobileAlt />,
    shortDesc: 'Reliable cross-platform apps with production-ready architecture.',
    longDesc:
      'We design and ship native-quality iOS and Android applications from a single codebase, backed by robust APIs, push notifications, offline support, and app-store release management.',
    features: [
      'Cross-platform apps (React Native) and native builds',
      'Offline-first and real-time data sync',
      'Play Store / App Store submission & release support',
      'Post-launch monitoring and maintenance',
    ],
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    category: 'Software Engineering',
    icon: <FaPaintBrush />,
    shortDesc: 'Research-driven interface design that reduces friction and builds trust.',
    longDesc:
      'Our design team maps user journeys, prototypes flows, and delivers production-ready design systems so engineering and design move in lockstep instead of guessing at each other\'s intent.',
    features: [
      'User research, wireframes, and interactive prototypes',
      'Design systems and component libraries',
      'Usability testing and iteration',
      'Handoff-ready specs for engineering teams',
    ],
  },
  {
    slug: 'api-development',
    title: 'API Development & Integration',
    category: 'Software Engineering',
    icon: <FaPlug />,
    shortDesc: 'Secure, documented APIs that connect your systems and partners.',
    longDesc:
      'We design REST and GraphQL APIs that hold up under real production load, and integrate third-party services — payments, messaging, ERPs, identity providers — into a single reliable backend.',
    features: [
      'REST / GraphQL API design and versioning',
      'Third-party and legacy system integrations',
      'Authentication, rate-limiting, and API security',
      'Webhooks and event-driven architecture',
    ],
  },
  {
    slug: 'ai-machine-learning',
    title: 'AI & Machine Learning',
    category: 'AI & Data',
    icon: <FaBrain />,
    shortDesc: 'Applied AI — generative AI, chatbots, computer vision, and predictive models.',
    longDesc:
      'We build and deploy production AI systems, not proofs of concept: generative AI features, AI-powered chatbots and virtual assistants, computer vision pipelines, and predictive/ML models trained on your data.',
    features: [
      'Generative AI features and LLM-powered workflows',
      'AI chatbots and conversational assistants',
      'Computer vision (detection, classification, OCR)',
      'Predictive models and ML pipeline deployment',
    ],
  },
  {
    slug: 'data-analytics',
    title: 'Data Analytics',
    category: 'AI & Data',
    icon: <FaChartLine />,
    shortDesc: 'Dashboards and reporting systems that turn raw data into decisions.',
    longDesc:
      'We build the data pipelines, warehouses, and BI dashboards that give leadership teams a single source of truth — from operational reporting to executive-level analytics.',
    features: [
      'Data pipeline design and warehousing',
      'Interactive BI dashboards and reporting',
      'KPI tracking and business intelligence',
      'SQL / Python-based data engineering',
    ],
  },
  {
    slug: 'cloud-solutions',
    title: 'Cloud Solutions',
    category: 'Cloud & Infrastructure',
    icon: <FaCloud />,
    shortDesc: 'Cloud architecture, migration, and management on AWS and Oracle Cloud.',
    longDesc:
      'We architect and manage cloud infrastructure on AWS and Oracle Cloud — migrations, cost optimization, security hardening, and high-availability deployments for production workloads.',
    features: [
      'Cloud migration and workload re-architecture',
      'AWS infrastructure design and management',
      'Oracle Cloud solutions and database services',
      'Cost optimization and security hardening',
    ],
  },
  {
    slug: 'devops',
    title: 'DevOps',
    category: 'Cloud & Infrastructure',
    icon: <FaServer />,
    shortDesc: 'CI/CD pipelines, containerization, and infrastructure automation.',
    longDesc:
      'We set up the pipelines and infrastructure-as-code that let your team ship reliably — automated testing, containerized deployments, monitoring, and incident-ready environments.',
    features: [
      'CI/CD pipeline design and automation',
      'Docker / container orchestration',
      'Infrastructure as code and environment management',
      'Monitoring, logging, and alerting setup',
    ],
  },
  {
    slug: 'it-consulting',
    title: 'IT Consulting',
    category: 'Consulting & Staffing',
    icon: <FaLightbulb />,
    shortDesc: 'Technology strategy and digital transformation advisory.',
    longDesc:
      'For businesses planning a modernization effort, a new platform, or a digital transformation roadmap, we provide advisory support — architecture reviews, technology selection, and phased execution plans.',
    features: [
      'Technology roadmap and architecture advisory',
      'Digital transformation planning',
      'Vendor and technology stack evaluation',
      'Phased modernization execution plans',
    ],
  },
  {
    slug: 'it-staffing',
    title: 'IT Staffing & Dedicated Teams',
    category: 'Consulting & Staffing',
    icon: <FaUsersCog />,
    shortDesc: 'Dedicated developers and resource augmentation for your delivery teams.',
    longDesc:
      'When you need to scale delivery quickly, we provide vetted, project-ready developers and dedicated teams that integrate directly into your existing engineering process.',
    features: [
      'Dedicated developers and full delivery pods',
      'Short and long-term resource augmentation',
      'Flexible engagement models',
      'Direct integration with your existing workflows',
    ],
  },
];

export const serviceCategories = Array.from(new Set(services.map((s) => s.category)));

export const getServiceBySlug = (slug: string) => services.find((s) => s.slug === slug);

export interface DigitalServiceItem {
  slug: string;
  title: string;
  icon: ReactNode;
  shortDesc: string;
}

export const digitalServices: DigitalServiceItem[] = [
  {
    slug: 'seo',
    title: 'SEO',
    icon: <FaChartLine />,
    shortDesc: 'Technical and content SEO to improve organic visibility and search rankings.',
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    icon: <FaHeadset />,
    shortDesc: 'Performance marketing, social media, and campaign management.',
  },
  {
    slug: 'branding',
    title: 'Branding',
    icon: <FaPaintBrush />,
    shortDesc: 'Brand identity, positioning, and visual design systems.',
  },
];
