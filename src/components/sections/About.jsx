import React from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, Zap, CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-lightGray relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold uppercase tracking-wider text-primary mb-3 font-heading"
          >
            About Me
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold font-heading text-secondary"
          >
            Passionate Developer Building Modern Web Experiences
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column - SVG Illustration Profile Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-sm aspect-square bg-white rounded-3xl p-6 shadow-xl border border-slate-100 flex items-center justify-center overflow-hidden group">
              {/* Animated hover gradient border */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
              
              {/* Premium Developer SVG Graphic */}
              <svg
                viewBox="0 0 200 200"
                className="w-full h-full relative z-10 text-slate-800"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Background circles */}
                <circle cx="100" cy="100" r="80" fill="url(#avatarGradient)" opacity="0.1" />
                <circle cx="100" cy="100" r="60" fill="url(#avatarGradient)" opacity="0.15" />
                
                {/* Tech icon floating behind */}
                <g opacity="0.75" className="animate-pulse">
                  {/* React shape */}
                  <ellipse cx="140" cy="60" rx="15" ry="6" stroke="#06B6D4" strokeWidth="1.5" transform="rotate(30, 140, 60)" />
                  <ellipse cx="140" cy="60" rx="15" ry="6" stroke="#06B6D4" strokeWidth="1.5" transform="rotate(-30, 140, 60)" />
                  <circle cx="140" cy="60" r="2" fill="#06B6D4" />

                  {/* Python shape */}
                  <path d="M55,60 C55,52 62,52 67,52 L75,52 L75,57 L67,57 C63,57 63,60 63,62 L63,65 L55,65 Z" fill="#2563EB" />
                  <path d="M75,65 C75,73 68,73 63,73 L55,73 L55,68 L63,68 C67,68 67,65 67,63 L67,60 L75,60 Z" fill="#06B6D4" />
                </g>

                {/* Developer Silhouette */}
                <path
                  d="M100 135 C115 135 135 142 142 155 C145 160 145 170 145 175 H55 C55 170 55 160 58 155 C65 142 85 135 100 135 Z"
                  fill="url(#avatarGradient)"
                />
                <circle cx="100" cy="95" r="25" fill="url(#avatarGradient)" />
                
                {/* Premium eyeglasses overlay to make it geeky and modern */}
                <path
                  d="M88 95 H96 M104 95 H112 M96 95 C96 98 100 98 100 95 M88 95 C88 99 94 99 94 95 M112 95 C112 99 106 99 106 95"
                  stroke="#ffffff"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                {/* Grid backdrop */}
                <defs>
                  <linearGradient id="avatarGradient" x1="55" y1="95" x2="145" y2="175" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#2563EB" />
                    <stop offset="1" stopColor="#06B6D4" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Decorative tags */}
              <div className="absolute bottom-4 left-4 right-4 bg-slate-900/95 text-white py-2.5 px-4 rounded-xl text-center backdrop-blur-md border border-white/10 z-20">
                <span className="text-xs font-mono font-bold tracking-wider uppercase text-accent">Kishore Henry G</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Professional Copy & Key Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <motion.h3
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-2xl font-bold font-heading text-secondary"
            >
              Freelance Web Developer &amp; Tech Consultant
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-slate-600 font-body leading-relaxed text-base"
            >
              Hello! I'm Kishore, a results-oriented freelance web developer dedicated to building high-converting, lightning-fast digital solutions. I specialize in designing and coding bespoke web applications, e-commerce stores, and high-performance administration panels.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-slate-600 font-body leading-relaxed text-base"
            >
              My workflow bridges clean design standards with robust system architecture. Using React and Tailwind CSS for cutting-edge frontends and Python for strong backends, I ensure that my clients receive secure, SEO-optimized, and fully responsive platforms.
            </motion.p>

            {/* Pillar Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4"
            >
              <div className="flex items-start space-x-3 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Award size={18} />
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-secondary text-sm">Quality Coded</h4>
                  <p className="text-xs text-slate-500 font-body mt-0.5">W3C compliant clean scripts</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent shrink-0">
                  <Zap size={18} />
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-secondary text-sm">Performance Focused</h4>
                  <p className="text-xs text-slate-500 font-body mt-0.5">Fast-loading Core Web Vitals</p>
                </div>
              </div>
            </motion.div>

            {/* Core Stack Bullet Points */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="pt-2 space-y-3"
            >
              <h4 className="font-heading font-bold text-secondary text-sm uppercase tracking-wider text-slate-500">Core Expertise Highlight</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  'React & Frontend Architecture',
                  'Modern Javascript (ES6+)',
                  'Python & Scripting Backends',
                  'Tailwind CSS & Responsive Layouts',
                  'Search Engine Optimization (SEO)',
                  'Version Control (Git/GitHub)',
                ].map((item) => (
                  <div key={item} className="flex items-center space-x-2 text-sm text-slate-700 font-body">
                    <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
          
        </div>
      </div>
    </section>
  );
}
