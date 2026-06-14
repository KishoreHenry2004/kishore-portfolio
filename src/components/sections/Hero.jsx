import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageSquare, Code, Sparkles, Terminal } from 'lucide-react';

export default function Hero() {
  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center bg-white overflow-hidden"
    >
      {/* Background blobs for premium depth */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full filter blur-3xl opacity-70 pointer-events-none translate-x-12 -translate-y-12"></div>
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-accent/5 rounded-full filter blur-3xl opacity-50 pointer-events-none -translate-x-12 translate-y-12"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column - Heading, Subtitle, CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-primary/5 text-primary px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider border border-primary/10"
            >
              <Sparkles size={14} className="animate-pulse" />
              <span>Available for Freelance Contracts</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-secondary leading-tight"
            >
              Professional Website <br />
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Development Services
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-slate-600 font-body max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              I build fast, responsive websites for businesses, blogs, dashboards, and e-commerce. Let's turn your vision into a high-performance web experience.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <button
                onClick={() => handleScrollTo('projects')}
                className="w-full sm:w-auto bg-primary hover:bg-primary/95 text-white font-medium px-8 py-4 rounded-2xl transition-all shadow-xl shadow-primary/20 hover:shadow-primary/30 flex items-center justify-center space-x-2 group"
              >
                <span>View Projects</span>
                <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => handleScrollTo('contact')}
                className="w-full sm:w-auto bg-white hover:bg-slate-50 text-secondary border border-slate-200 hover:border-slate-300 font-medium px-8 py-4 rounded-2xl transition-all flex items-center justify-center space-x-2"
              >
                <MessageSquare size={18} />
                <span>Contact Me</span>
              </button>
            </motion.div>

            {/* Micro stats banner for credibility */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-100 max-w-md mx-auto lg:mx-0"
            >
              <div>
                <p className="text-2xl font-bold text-secondary font-heading">100%</p>
                <p className="text-xs text-slate-500 font-body">Responsive Layouts</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-secondary font-heading">90+</p>
                <p className="text-xs text-slate-500 font-body">Lighthouse Score</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-secondary font-heading">&lt;2s</p>
                <p className="text-xs text-slate-500 font-body">Load Time Speed</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Animated Coding Illustration */}
          <div className="lg:col-span-5 flex justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full max-w-lg aspect-square relative"
            >
              {/* Floating blobs behind illustration */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-accent/10 rounded-3xl transform rotate-6 scale-95 opacity-50 -z-10"></div>
              
              {/* Main Coding Window */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="w-full h-full bg-secondary rounded-2xl shadow-2xl border border-slate-800 p-4 flex flex-col justify-between overflow-hidden"
              >
                {/* Editor Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 mb-2">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                  </div>
                  <div className="flex items-center space-x-1.5 text-xs text-slate-500 font-mono bg-slate-900/60 px-3 py-1 rounded-md border border-slate-800/40">
                    <Terminal size={12} className="text-accent" />
                    <span>App.jsx</span>
                  </div>
                  <div className="w-14"></div>
                </div>

                {/* Editor Body - Coding mockup */}
                <div className="flex-1 font-mono text-xs sm:text-sm space-y-2.5 overflow-y-auto text-slate-300 py-2 scrollbar-none">
                  <div>
                    <span className="text-pink-400">import</span> React, &#123; useState &#125; <span className="text-pink-400">from</span> <span className="text-green-300">'react'</span>;
                  </div>
                  <div>
                    <span className="text-pink-400">import</span> &#123; motion &#125; <span className="text-pink-400">from</span> <span className="text-green-300">'framer-motion'</span>;
                  </div>
                  <div className="text-slate-500 font-italic">// Initialize developer specifications</div>
                  <div>
                    <span className="text-cyan-400">const</span> <span className="text-yellow-300">Developer</span> = &#123;
                  </div>
                  <div className="pl-4">
                    name: <span className="text-green-300">'Kishore Henry G'</span>,
                  </div>
                  <div className="pl-4">
                    role: <span className="text-green-300">'Freelance Web Developer'</span>,
                  </div>
                  <div className="pl-4">
                    coreTech: [<span className="text-green-300">'React'</span>, <span className="text-green-300">'TailwindCSS'</span>, <span className="text-green-300">'Python'</span>],
                  </div>
                  <div className="pl-4">
                    focus: <span className="text-green-300">'SEO &amp; High Performance'</span>,
                  </div>
                  <div className="pl-4">
                    availability: <span className="text-green-300">'Open for Projects'</span>
                  </div>
                  <div>&#125;;</div>
                  <br />
                  <div>
                    <span className="text-pink-400">export default function</span> <span className="text-yellow-300">Portfolio</span>() &#123;
                  </div>
                  <div className="pl-4">
                    <span className="text-pink-400">return</span> (
                  </div>
                  <div className="pl-8 text-cyan-400">&lt;<span className="text-yellow-300">motion.div</span> <span className="text-purple-400">animate</span>=<span className="text-green-300">&#123;floating&#125;</span>&gt;</div>
                  <div className="pl-12 text-slate-300">&lt;<span className="text-blue-400">HeroSection</span> dev=&#123;Developer&#125; /&gt;</div>
                  <div className="pl-12 text-slate-300">&lt;<span className="text-blue-400">ServicesGrid</span> /&gt;</div>
                  <div className="pl-8 text-cyan-400">&lt;/<span className="text-yellow-300">motion.div</span>&gt;</div>
                  <div className="pl-4">);</div>
                  <div>&#125;</div>
                </div>

                {/* Bottom Console panel */}
                <div className="mt-2 bg-slate-950/80 rounded-xl p-3 border border-slate-800/80 font-mono text-[10px] sm:text-xs text-slate-400 space-y-1">
                  <div className="flex items-center space-x-1.5 text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                    <span>Vite v5.4.10 ready. Dev server running...</span>
                  </div>
                  <div className="text-slate-500">&gt; Local: http://localhost:5173/</div>
                  <div className="text-slate-500">&gt; Building production bundle...</div>
                  <div className="text-slate-300 flex items-center space-x-1">
                    <span>&gt; Lighthouse Performance:</span>
                    <span className="text-emerald-400 font-bold bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-900/40">98/100</span>
                  </div>
                </div>
              </motion.div>

              {/* Floating Decorative Elements */}
              <motion.div
                animate={{ y: [-15, 10, -15] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-6 -left-6 bg-white rounded-xl shadow-lg border border-slate-100 p-3 flex items-center space-x-2.5 z-20 pointer-events-none"
              >
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <Code size={16} />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-body font-medium">Clean Code</p>
                  <p className="text-xs font-bold text-secondary font-heading">Semantic HTML</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [12, -8, 12] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-4 -right-6 bg-white rounded-xl shadow-lg border border-slate-100 p-3 flex items-center space-x-2.5 z-20 pointer-events-none"
              >
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                  <Sparkles size={16} />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-body font-medium">SEO Optimized</p>
                  <p className="text-xs font-bold text-secondary font-heading">95+ Performance</p>
                </div>
              </motion.div>

            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
