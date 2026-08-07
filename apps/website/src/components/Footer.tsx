import React from 'react';
import { FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const quickLinks = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Team', href: '/#team' },
  { label: 'Talent & Careers', href: '/talent' },
  { label: 'Contact', href: '/#contact' },
];

const Footer: React.FC = () => {
  return (
    <footer className="site-footer relative mt-16 overflow-hidden border-t border-slate-800 bg-[#0b1220] px-4 pb-6 pt-12 text-slate-300 sm:px-8 lg:px-10">

      <div className="mx-auto grid max-w-7xl gap-8 border-b border-slate-700/70 pb-10 md:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-1">
          <div className="inline-flex items-center gap-2 text-white">
            <span className="brand-mark">F</span>
            <span className="text-lg font-bold">Foster<span className="text-blue-400">AI</span></span>
          </div>
          <p className="mt-4 text-sm leading-7 text-slate-400">
            An AI-driven technology partner delivering software, cloud, and enterprise products — with internship and training programs building the next generation of engineers.
          </p>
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
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-200">Connect</h4>
          <div className="mt-4 flex items-center gap-2">
            <a href="https://www.linkedin.com/company/fosterai-technology/" target="_blank" rel="noreferrer" className="social-pill" aria-label="LinkedIn"><FaLinkedinIn /></a>
            <a href="https://www.instagram.com/fosterai778/" target="_blank" rel="noreferrer" className="social-pill" aria-label="Instagram"><FaInstagram /></a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-5 flex max-w-7xl flex-col items-center justify-between gap-3 text-xs text-slate-500 sm:flex-row">
        <p>© 2026 FosterAI Technologies. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a href="#" className="footer-link">Privacy Policy</a>
          <a href="#" className="footer-link">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
