import React from 'react';
import { Github, Linkedin, Instagram, Mail, PhoneCall, Code } from 'lucide-react';

const socialLinks = [
  { icon: Github, href: 'https://github.com', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
  { icon: Mail, href: 'mailto:kishorehenryg@gmail.com', label: 'Email' },
  { icon: PhoneCall, href: 'https://wa.me/1234567890', label: 'WhatsApp' }, // Update with realistic/placeholder link
];

const quickLinks = [
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Process', href: '#process' },
];

const clientTypes = [
  { name: 'Small Businesses', href: '#services' },
  { name: 'Startups', href: '#services' },
  { name: 'Bloggers', href: '#services' },
  { name: 'E-commerce Stores', href: '#services' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const element = document.getElementById(href.substring(1));
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="bg-secondary text-slate-400 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Logo & Bio */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-white font-bold text-xl">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white">
                <Code size={18} />
              </div>
              <span>
                Kishore<span className="text-primary font-medium">.dev</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed font-body pt-2">
              Premium website development services tailored for small businesses, startups, e-commerce, and content creators. Coded with performance and user experience in mind.
            </p>
            {/* Social Icons */}
            <div className="flex items-center space-x-3 pt-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-primary text-slate-300 hover:text-white flex items-center justify-center transition-all duration-200 border border-slate-700/50"
                    aria-label={social.label}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-heading font-semibold text-base mb-4 tracking-wide">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-sm font-body hover:text-white transition-colors duration-150"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Target Clients */}
          <div>
            <h4 className="text-white font-heading font-semibold text-base mb-4 tracking-wide">
              Solutions
            </h4>
            <ul className="space-y-2.5">
              {clientTypes.map((type) => (
                <li key={type.name}>
                  <a
                    href={type.href}
                    onClick={(e) => handleLinkClick(e, type.href)}
                    className="text-sm font-body hover:text-white transition-colors duration-150"
                  >
                    {type.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Quick View */}
          <div>
            <h4 className="text-white font-heading font-semibold text-base mb-4 tracking-wide">
              Get in Touch
            </h4>
            <p className="text-sm font-body leading-relaxed mb-4">
              Have an upcoming project or need a quote? Reach out directly.
            </p>
            <div className="space-y-2 text-sm">
              <p>
                <span className="text-slate-500 font-medium font-heading">Email:</span>{' '}
                <a
                  href="mailto:kishorehenryg@gmail.com"
                  className="hover:text-white transition-colors"
                >
                  kishorehenryg@gmail.com
                </a>
              </p>
              <p>
                <span className="text-slate-500 font-medium font-heading">Telegram/WhatsApp:</span>{' '}
                <a
                  href="https://wa.me/1234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  +1 (234) 567-890
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright bar */}
        <div className="pt-8 mt-8 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p className="font-body text-slate-500 text-center md:text-left">
            &copy; {currentYear} Kishore Henry G. All rights reserved. Designed & built with excellence.
          </p>
          <div className="flex space-x-6 text-slate-500 font-body">
            <a href="#about" onClick={(e) => handleLinkClick(e, '#about')} className="hover:text-slate-300">Privacy Policy</a>
            <a href="#about" onClick={(e) => handleLinkClick(e, '#about')} className="hover:text-slate-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
