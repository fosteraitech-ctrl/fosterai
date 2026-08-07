import type { ReactNode } from 'react';
import {
  FaSchool,
  FaHospital,
  FaHardHat,
  FaTicketAlt,
  FaFileContract,
  FaUsersCog,
  FaAddressBook,
  FaRobot,
} from 'react-icons/fa';

export interface ProductItem {
  slug: string;
  title: string;
  tagline: string;
  industry: string;
  icon: ReactNode;
  shortDesc: string;
  longDesc: string;
  features: string[];
  idealFor: string;
}

export const products: ProductItem[] = [
  {
    slug: 'school-erp',
    title: 'School ERP',
    tagline: 'One system for admissions, academics, and administration.',
    industry: 'Education',
    icon: <FaSchool />,
    shortDesc: 'A complete platform for admissions, attendance, fees, exams, and communication.',
    longDesc:
      'FosterAI School ERP brings admissions, academics, attendance, fee management, and parent-teacher communication into a single platform — built for schools that need less paperwork and more visibility into daily operations.',
    features: [
      'Admissions and student information management',
      'Attendance, timetable, and exam/report card modules',
      'Fee collection and financial reporting',
      'Parent-teacher communication portal',
      'Role-based access for staff, teachers, and administrators',
    ],
    idealFor: 'Schools, coaching institutes, and multi-branch education groups.',
  },
  {
    slug: 'hospital-management-system',
    title: 'Hospital Management System',
    tagline: 'Streamlined patient care and hospital operations.',
    industry: 'Healthcare',
    icon: <FaHospital />,
    shortDesc: 'Manage patient records, appointments, billing, and hospital operations in one place.',
    longDesc:
      'A healthcare operations platform covering patient registration, appointment scheduling, electronic medical records, billing, and inventory — designed to reduce administrative overhead for clinics and hospitals.',
    features: [
      'Patient registration and electronic medical records',
      'OPD/IPD appointment and bed management',
      'Billing, insurance, and pharmacy/inventory tracking',
      'Doctor and staff scheduling',
      'Reporting dashboards for hospital administrators',
    ],
    idealFor: 'Hospitals, multi-specialty clinics, and diagnostic centers.',
  },
  {
    slug: 'construction-erp',
    title: 'Construction ERP',
    tagline: 'Project, material, and cost control for construction businesses.',
    industry: 'Construction',
    icon: <FaHardHat />,
    shortDesc: 'Track project timelines, material procurement, labor, and budgets from one dashboard.',
    longDesc:
      'Built for contractors and construction firms managing multiple sites at once, this ERP centralizes project scheduling, material and vendor procurement, labor tracking, and budget control.',
    features: [
      'Multi-project and site-wise tracking',
      'Material procurement and vendor management',
      'Labor and subcontractor tracking',
      'Budget vs. actual cost reporting',
      'Document and compliance management',
    ],
    idealFor: 'Contractors, real estate developers, and construction firms.',
  },
  {
    slug: 'ticket-management-system',
    title: 'Ticket Management System',
    tagline: 'Organized support, faster resolutions.',
    industry: 'Business Operations',
    icon: <FaTicketAlt />,
    shortDesc: 'Track, prioritize, and resolve customer and internal support tickets.',
    longDesc:
      'A support desk platform for teams that need clear ownership and SLAs on every request — customer support, internal IT helpdesk, or cross-department issue tracking.',
    features: [
      'Ticket creation, categorization, and prioritization',
      'Assignment workflows and escalation rules',
      'SLA timers and breach alerts',
      'Customer and agent-facing dashboards',
      'Reporting on resolution time and team performance',
    ],
    idealFor: 'Support teams, IT helpdesks, and customer service operations.',
  },
  {
    slug: 'sla-management-system',
    title: 'SLA Management System',
    tagline: 'Never miss a service commitment.',
    industry: 'Business Operations',
    icon: <FaFileContract />,
    shortDesc: 'Define, track, and enforce service-level agreements across teams and vendors.',
    longDesc:
      'For businesses managing multiple client or vendor contracts, this system tracks SLA definitions, deadlines, and breach conditions automatically — with alerts before commitments are missed, not after.',
    features: [
      'SLA definition and contract mapping',
      'Automated deadline tracking and breach alerts',
      'Vendor and client performance scorecards',
      'Escalation workflows',
      'Compliance and audit reporting',
    ],
    idealFor: 'Enterprises managing vendor contracts and service commitments.',
  },
  {
    slug: 'crm',
    title: 'CRM',
    tagline: 'A clear view of every lead, deal, and customer.',
    industry: 'Business Operations',
    icon: <FaAddressBook />,
    shortDesc: 'Manage leads, sales pipelines, and customer relationships in one system.',
    longDesc:
      'A sales and customer relationship platform that tracks leads from first contact through closed deal, with pipeline visibility, follow-up automation, and reporting for sales leadership.',
    features: [
      'Lead capture and pipeline management',
      'Contact and account history tracking',
      'Follow-up reminders and task automation',
      'Sales performance dashboards',
      'Integration with email and communication channels',
    ],
    idealFor: 'Sales teams, agencies, and businesses managing an active pipeline.',
  },
  {
    slug: 'hrms',
    title: 'HRMS',
    tagline: 'Payroll, attendance, and people management — simplified.',
    industry: 'Business Operations',
    icon: <FaUsersCog />,
    shortDesc: 'Manage employee records, attendance, payroll, and performance in one platform.',
    longDesc:
      'A human resource management system covering the full employee lifecycle — onboarding, attendance, leave, payroll, and performance reviews — built to reduce manual HR admin work.',
    features: [
      'Employee records and onboarding workflows',
      'Attendance, leave, and shift management',
      'Payroll processing and payslip generation',
      'Performance review cycles',
      'Self-service portal for employees',
    ],
    idealFor: 'Growing businesses and enterprises managing distributed teams.',
  },
  {
    slug: 'ai-chatbot-platform',
    title: 'AI Chatbot Platform',
    tagline: 'Automate conversations across support, sales, and operations.',
    industry: 'AI & Automation',
    icon: <FaRobot />,
    shortDesc: 'A configurable AI chatbot platform for websites, support, and internal workflows.',
    longDesc:
      'Deploy AI-powered chatbots trained on your business content to handle customer support, lead qualification, and internal knowledge queries — with human handoff when a conversation needs it.',
    features: [
      'Custom-trained conversational AI on your data',
      'Website, WhatsApp, and internal tool deployment',
      'Lead qualification and support automation',
      'Human handoff and escalation flows',
      'Analytics on conversation volume and outcomes',
    ],
    idealFor: 'Businesses looking to automate support and lead-response workflows.',
  },
];

export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug);
