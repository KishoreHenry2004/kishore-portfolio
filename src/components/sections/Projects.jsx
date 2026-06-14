import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Monitor, Smartphone, Layers } from 'lucide-react';

const projects = [
  {
    title: 'ApexStore E-Commerce',
    type: 'E-commerce Platform',
    description: 'A premium retail storefront featuring real-time catalog filtering, product searches, local state-managed shopping carts, and simulated checkout systems.',
    tech: ['React', 'Tailwind CSS', 'Framer Motion'],
    liveLink: 'https://apexstore-demo.vercel.app',
    githubLink: 'https://github.com',
    device: 'desktop',
    // Custom SVG screen mockup
    svgPreview: (
      <svg viewBox="0 0 240 140" fill="none" className="w-full h-full bg-slate-900">
        {/* Mock Store Header */}
        <rect x="0" y="0" width="240" height="20" fill="#1e293b" />
        <circle cx="15" cy="10" r="4" fill="#ef4444" />
        <circle cx="27" cy="10" r="4" fill="#eab308" />
        <circle cx="39" cy="10" r="4" fill="#22c55e" />
        <rect x="60" y="6" width="120" height="8" rx="4" fill="#334155" />
        {/* Mock Store Grid */}
        <rect x="15" y="35" width="60" height="40" rx="4" fill="#334155" />
        <rect x="15" y="80" width="40" height="6" rx="2" fill="#2563EB" />
        <rect x="15" y="90" width="25" height="5" rx="2.5" fill="#06B6D4" />

        <rect x="90" y="35" width="60" height="40" rx="4" fill="#334155" />
        <rect x="90" y="80" width="40" height="6" rx="2" fill="#2563EB" />
        <rect x="90" y="90" width="25" height="5" rx="2.5" fill="#06B6D4" />

        <rect x="165" y="35" width="60" height="40" rx="4" fill="#334155" />
        <rect x="165" y="80" width="40" height="6" rx="2" fill="#2563EB" />
        <rect x="165" y="90" width="25" height="5" rx="2.5" fill="#06B6D4" />
        
        {/* Product card hover outline */}
        <rect x="86" y="31" width="68" height="70" rx="6" stroke="#06B6D4" strokeWidth="1.5" strokeDasharray="2" />
      </svg>
    ),
  },
  {
    title: 'SaaS Analytics Dashboard',
    type: 'Operations Control Hub',
    description: 'An interactive operational dashboard with live data reporting, customizable sidebars, user management logs, and charts showing performance metrics.',
    tech: ['React', 'Tailwind CSS', 'Recharts'],
    liveLink: 'https://saas-dashboard-demo.vercel.app',
    githubLink: 'https://github.com',
    device: 'desktop',
    svgPreview: (
      <svg viewBox="0 0 240 140" fill="none" className="w-full h-full bg-slate-900">
        {/* Mock OS Layout */}
        <rect x="0" y="0" width="50" height="140" fill="#1e293b" />
        <rect x="60" y="15" width="165" height="110" rx="8" fill="#0f172a" />
        {/* Sidebar Items */}
        <circle cx="25" cy="25" r="8" fill="#2563EB" />
        <rect x="10" y="50" width="30" height="6" rx="2" fill="#334155" />
        <rect x="10" y="65" width="30" height="6" rx="2" fill="#334155" />
        <rect x="10" y="80" width="30" height="6" rx="2" fill="#2563EB" opacity="0.6" />
        {/* Chart inside main window */}
        <path d="M 80,100 L 110,70 L 140,85 L 170,45 L 200,60" stroke="#06B6D4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="170" cy="45" r="4" fill="#06B6D4" />
        <rect x="80" y="30" width="40" height="15" rx="3" fill="#1e293b" />
        <rect x="87" y="35" width="26" height="5" rx="2" fill="#94a3b8" />
      </svg>
    ),
  },
  {
    title: 'Novella Publishing CMS',
    type: 'Fast Blogger System',
    description: 'A content management system and blog platform optimized for mobile responsiveness, high-quality typography readability, and instant loading speeds.',
    tech: ['React', 'Tailwind CSS', 'Markdown'],
    liveLink: 'https://novella-cms.vercel.app',
    githubLink: 'https://github.com',
    device: 'mobile',
    svgPreview: (
      <svg viewBox="0 0 240 140" fill="none" className="w-full h-full bg-slate-900">
        {/* Mock Phone Frame in Center */}
        <rect x="85" y="10" width="70" height="120" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="2" />
        <rect x="105" y="14" width="30" height="4" rx="2" fill="#334155" />
        {/* Mobile Content */}
        <rect x="95" y="30" width="50" height="30" rx="4" fill="#1e293b" />
        <circle cx="120" cy="45" r="8" fill="#2563EB" opacity="0.4" />
        {/* Article Titles */}
        <rect x="95" y="70" width="50" height="6" rx="2" fill="#f8fafc" />
        <rect x="95" y="82" width="40" height="4" rx="1" fill="#64748b" />
        <rect x="95" y="90" width="45" height="4" rx="1" fill="#64748b" />
        <rect x="95" y="102" width="30" height="6" rx="2" fill="#06B6D4" />
      </svg>
    ),
  },
  {
    title: 'EduSphere Academy LMS',
    type: 'Educational Interface',
    description: 'A platform built for training courses, tracking module completion, viewing lectures, and testing student capabilities in interactive quizzes.',
    tech: ['React', 'Tailwind CSS', 'Python'],
    liveLink: 'https://edusphere-lms.vercel.app',
    githubLink: 'https://github.com',
    device: 'desktop',
    svgPreview: (
      <svg viewBox="0 0 240 140" fill="none" className="w-full h-full bg-slate-900">
        {/* Lesson View Panel */}
        <rect x="10" y="15" width="140" height="110" rx="6" fill="#1e293b" />
        <circle cx="80" cy="70" r="16" fill="#06B6D4" opacity="0.8" />
        <polygon points="76,62 90,70 76,78" fill="#ffffff" />
        
        {/* Playlist Sidebar */}
        <rect x="160" y="15" width="70" height="110" rx="6" fill="#0f172a" />
        <rect x="168" y="25" width="54" height="20" rx="3" fill="#2563EB" />
        <rect x="168" y="52" width="54" height="20" rx="3" fill="#334155" />
        <rect x="168" y="79" width="54" height="20" rx="3" fill="#334155" />
      </svg>
    ),
  },
  {
    title: 'Zenith Marketing Website',
    type: 'Agency Portal Page',
    description: 'A modern, landing page featuring rich animations, clean dark-mode sections, pricing tables, and embedded interactive service cards.',
    tech: ['React', 'Tailwind CSS', 'Framer Motion'],
    liveLink: 'https://zenith-agency.vercel.app',
    githubLink: 'https://github.com',
    device: 'desktop',
    svgPreview: (
      <svg viewBox="0 0 240 140" fill="none" className="w-full h-full bg-slate-900">
        {/* Gradient Hero background */}
        <rect x="0" y="0" width="240" height="140" fill="url(#zenithGrad)" />
        {/* Floating cards */}
        <rect x="20" y="20" width="200" height="25" rx="4" fill="#0f172a" opacity="0.8" />
        <circle cx="35" cy="32" r="6" fill="#2563EB" />
        <rect x="50" y="29" width="80" height="6" rx="2" fill="#94a3b8" />
        
        {/* Dynamic design grids */}
        <rect x="20" y="60" width="90" height="60" rx="6" fill="#0f172a" opacity="0.8" />
        <rect x="130" y="60" width="90" height="60" rx="6" fill="#0f172a" opacity="0.8" />
        
        <circle cx="65" cy="85" r="12" fill="#06B6D4" opacity="0.6" />
        <circle cx="175" cy="85" r="12" fill="#2563EB" opacity="0.6" />

        <defs>
          <linearGradient id="zenithGrad" x1="0" y1="0" x2="240" y2="140" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0f172a" />
            <stop offset="1" stopColor="#1e293b" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    title: 'TaskFlow Operations Kanban',
    type: 'Collaborative App',
    description: 'A project board showcasing columns for to-do items, items currently in development, complete tests, and automatic storage archiving.',
    tech: ['React', 'Tailwind CSS', 'LocalStore'],
    liveLink: 'https://taskflow-demo.vercel.app',
    githubLink: 'https://github.com',
    device: 'desktop',
    svgPreview: (
      <svg viewBox="0 0 240 140" fill="none" className="w-full h-full bg-slate-900">
        {/* Header */}
        <rect x="0" y="0" width="240" height="20" fill="#1e293b" />
        <rect x="15" y="6" width="50" height="8" rx="2" fill="#2563EB" />
        {/* Kanban Columns */}
        {/* Col 1 */}
        <rect x="15" y="30" width="60" height="100" rx="4" fill="#0f172a" />
        <rect x="22" y="38" width="46" height="20" rx="3" fill="#1e293b" />
        <rect x="27" y="44" width="25" height="4" rx="1" fill="#64748b" />
        <rect x="22" y="64" width="46" height="25" rx="3" fill="#1e293b" />
        {/* Col 2 */}
        <rect x="90" y="30" width="60" height="100" rx="4" fill="#0f172a" />
        <rect x="97" y="38" width="46" height="30" rx="3" fill="#1e293b" stroke="#06B6D4" strokeWidth="1" />
        <rect x="102" y="44" width="30" height="4" rx="1" fill="#64748b" />
        {/* Col 3 */}
        <rect x="165" y="30" width="60" height="100" rx="4" fill="#0f172a" />
        <rect x="172" y="38" width="46" height="20" rx="3" fill="#1e293b" />
        <rect x="172" y="64" width="46" height="20" rx="3" fill="#2563EB" opacity="0.3" />
      </svg>
    ),
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold uppercase tracking-wider text-primary mb-3 font-heading"
          >
            My Projects
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold font-heading text-secondary"
          >
            Realized Works That Deliver Value
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-slate-500 font-body text-base max-w-xl mx-auto"
          >
            Browse a selection of products designed, styled, and coded for operational businesses, content writers, and e-merchants.
          </motion.p>
        </div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-lg shadow-slate-100/50 flex flex-col justify-between group h-full"
            >
              <div>
                {/* SVG screen representation */}
                <div className="aspect-[16/10] overflow-hidden relative border-b border-slate-100 group-hover:opacity-95 transition-opacity">
                  {project.svgPreview}
                  <div className="absolute inset-0 bg-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white text-secondary font-semibold text-xs px-4 py-2 rounded-xl shadow-md flex items-center space-x-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                      <Layers size={12} />
                      <span>View Specifications</span>
                    </span>
                  </div>
                </div>

                {/* Card Copy */}
                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-accent font-heading">
                      {project.type}
                    </span>
                    <h3 className="text-lg font-bold font-heading text-secondary group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-slate-600 font-body text-xs sm:text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tech.map((badge) => (
                      <span
                        key={badge}
                        className="bg-slate-50 text-slate-500 font-body text-[10px] font-semibold px-2.5 py-1 rounded-md border border-slate-100"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Buttons */}
              <div className="p-6 pt-0 border-t border-slate-50/50 flex items-center gap-3">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-primary hover:bg-primary/95 text-white font-medium font-body py-2.5 px-4 rounded-xl text-xs text-center transition-all flex items-center justify-center space-x-1 shadow-md shadow-primary/10 hover:shadow-primary/20"
                >
                  <ExternalLink size={14} />
                  <span>Live Demo</span>
                </a>
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2.5 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-1 border border-slate-200/50"
                  aria-label="GitHub Repository"
                >
                  <Github size={14} />
                  <span>Code</span>
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
