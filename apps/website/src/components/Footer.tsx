import React, { useState } from 'react';
import { FaInstagram, FaLinkedinIn, FaFacebookF, FaWhatsapp } from 'react-icons/fa';
import { useSiteContent } from '../util/useSiteContent';
import InternshipApplicationModal from './InternshipApplicationModal';

const quickLinks = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Team', href: '/#team' },
  { label: 'Talent & Careers', href: '/talent' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/#contact' },
];

const footerDefaults = {
  tagline:
    'An AI-driven technology partner delivering software, cloud, and enterprise products — with internship and training programs building the next generation of engineers.',
  copyrightText: '© 2026 FosterAI Technologies. All rights reserved.',
  linkedinUrl: 'https://www.linkedin.com/company/fosterai-technology/',
  instagramUrl: 'https://www.instagram.com/fosterai778/',
  facebookUrl: '',
};

const contactDefaults = {
  whatsapp: '919582273806',
};

const Footer: React.FC = () => {
  const footer = useSiteContent('site-footer', footerDefaults);
  const contact = useSiteContent('site-contact', contactDefaults);
  const [isInternshipModalOpen, setIsInternshipModalOpen] = useState(false);
  return (
    <footer className="site-footer relative mt-16 overflow-hidden border-t border-slate-800 bg-[#0b1220] px-4 pb-6 pt-12 text-slate-300 sm:px-8 lg:px-10">

      <div className="mx-auto grid max-w-7xl gap-8 border-b border-slate-700/70 pb-10 md:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <div className="inline-flex items-center gap-2 text-white">
            <span className="brand-mark">F</span>
            <span className="text-lg font-bold">Foster<span className="text-blue-400">AI</span></span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
            {footer.tagline}
          </p>
          <div className="mt-5 flex items-center gap-2">
            {footer.facebookUrl ? (
              <a href={footer.facebookUrl} target="_blank" rel="noreferrer" className="social-pill" aria-label="Facebook"><FaFacebookF /></a>
            ) : null}
            <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer" className="social-pill" aria-label="WhatsApp"><FaWhatsapp /></a>
            <a href={footer.linkedinUrl} target="_blank" rel="noreferrer" className="social-pill" aria-label="LinkedIn"><FaLinkedinIn /></a>
            <a href={footer.instagramUrl} target="_blank" rel="noreferrer" className="social-pill" aria-label="Instagram"><FaInstagram /></a>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-200">Quick Links</h4>
          <div className="mt-4 space-y-2 text-sm">
            {quickLinks.map((link) => (
              <a key={link.label} href={link.href} className="footer-link block">{link.label}</a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-200">Services</h4>
          <div className="mt-4 space-y-2 text-sm text-slate-400">
            <a href="/services/custom-software-development" className="footer-link block">Custom Software Development</a>
            <a href="/services/mobile-app-development" className="footer-link block">Mobile App Development</a>
            <a href="/services/ai-machine-learning" className="footer-link block">AI & Machine Learning</a>
            <a href="/services/cloud-solutions" className="footer-link block">Cloud Solutions</a>
            <a href="/services/it-staffing" className="footer-link block">IT Staffing</a>
            <a href="/services" className="footer-link block">View All Services</a>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-200">Products</h4>
          <div className="mt-4 space-y-2 text-sm text-slate-400">
            <a href="/products/school-erp" className="footer-link block">School ERP</a>
            <a href="/products/hospital-management-system" className="footer-link block">Hospital Management System</a>
            <a href="/products/crm" className="footer-link block">CRM</a>
            <a href="/products/hrms" className="footer-link block">HRMS</a>
            <a href="/products" className="footer-link block">View All Products</a>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-200">Talent Solutions</h4>
          <div className="mt-4 space-y-2 text-sm text-slate-400">
            <a href="/talent" className="footer-link block">Internship Programs</a>
            <a href="/talent" className="footer-link block">Corporate Training</a>
            <a href="/talent" className="footer-link block">Campus Training</a>
            <button
              type="button"
              onClick={() => setIsInternshipModalOpen(true)}
              className="footer-link block text-left text-blue-400 hover:text-blue-300"
            >
              Apply for Internship
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-5 flex max-w-7xl flex-col items-center justify-between gap-3 text-xs text-slate-500 sm:flex-row">
        <p>{footer.copyrightText}</p>
        <div className="flex items-center gap-4">
          <a href="#" className="footer-link">Privacy Policy</a>
          <a href="#" className="footer-link">Terms & Conditions</a>
        </div>
      </div>
      <InternshipApplicationModal isOpen={isInternshipModalOpen} onClose={() => setIsInternshipModalOpen(false)} />
    </footer>
  );
};

export default Footer;
