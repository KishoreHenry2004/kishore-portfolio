import React from 'react';
import { motion } from 'framer-motion';
import { Globe, BookOpen, LayoutDashboard, ShoppingCart, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Business Websites',
    description: 'Establish a credible digital presence with modern, fully responsive informational websites. Perfect for local service providers, corporate firms, and startups looking to attract and convert local leads.',
    deliverables: ['Custom landing page design', 'Contact form integrations', 'Responsive mobile-first layout', 'Google Maps & Analytics setup'],
    color: 'from-blue-500/20 to-blue-600/5',
    iconColor: 'text-blue-600',
    borderColor: 'hover:border-blue-500/30',
  },
  {
    icon: BookOpen,
    title: 'Blog Websites',
    description: 'Engage your audience with highly optimized content-driven platforms. Designed with readability, content management interfaces, speed, and standard SEO optimization to grow organic search traffic.',
    deliverables: ['Optimized typography hierarchy', 'Fast article loading times', 'Newsletter subscription integration', 'Content categorization & tagging'],
    color: 'from-emerald-500/20 to-emerald-600/5',
    iconColor: 'text-emerald-600',
    borderColor: 'hover:border-emerald-500/30',
  },
  {
    icon: LayoutDashboard,
    title: 'Dashboard Development',
    description: 'Build robust single-page administration panels to manage operations or visualize complex business metrics. I build highly responsive dashboards featuring clean data charts, sidebars, and tab flows.',
    deliverables: ['Interactive charting and graphs', 'State management & user flow', 'Table filters and exports', 'Clean modular design systems'],
    color: 'from-purple-500/20 to-purple-600/5',
    iconColor: 'text-purple-600',
    borderColor: 'hover:border-purple-500/30',
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce Websites',
    description: 'Increase conversions and sales with premium online store platforms. Coded with secure product catalogs, filtering systems, easy payment flows, and seamless checkout pipelines.',
    deliverables: ['Product search & categorization', 'Dynamic cart & checkout flow', 'Stripe or custom payment gateways', 'Sales administration panel'],
    color: 'from-pink-500/20 to-pink-600/5',
    iconColor: 'text-pink-600',
    borderColor: 'hover:border-pink-500/30',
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
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

export default function Services() {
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
    <section id="services" className="py-24 bg-white relative overflow-hidden">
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
            Services Offered
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold font-heading text-secondary"
          >
            Tailored Development Solutions for Digital Success
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-slate-500 font-body text-base max-w-xl mx-auto"
          >
            I focus on performance, aesthetics, and conversions to help businesses achieve their online milestones.
          </motion.p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={cardVariants}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className={`bg-white rounded-3xl p-8 border border-slate-100 shadow-md shadow-slate-100/30 flex flex-col justify-between transition-all duration-300 ${service.borderColor}`}
              >
                <div>
                  {/* Icon and Title */}
                  <div className="flex items-center space-x-4 mb-6">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center ${service.iconColor} shrink-0`}>
                      <Icon size={28} />
                    </div>
                    <h3 className="text-xl font-bold font-heading text-secondary">{service.title}</h3>
                  </div>

                  {/* Description */}
                  <p className="text-slate-600 font-body text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Bullet Deliverables */}
                  <div className="space-y-2 mb-8">
                    <p className="text-xs font-heading font-semibold text-slate-400 uppercase tracking-wider">What's Included</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-body text-slate-500">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-center space-x-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"></span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Call-to-action button inside card */}
                <button
                  onClick={() => handleScrollTo('contact')}
                  className="w-full bg-slate-50 hover:bg-primary hover:text-white text-secondary font-semibold font-body py-3 px-4 rounded-xl text-xs transition-all flex items-center justify-center space-x-1.5 group border border-slate-100 hover:border-primary"
                >
                  <span>Request Quote</span>
                  <ArrowRight size={14} className="transform group-hover:translate-x-0.5 transition-transform" />
                </button>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Lead Call-out */}
        <div className="mt-16 bg-gradient-to-tr from-secondary to-slate-900 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden shadow-2xl border border-slate-800">
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full filter blur-3xl opacity-30 pointer-events-none translate-x-20 -translate-y-20"></div>
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <h3 className="text-2xl font-bold font-heading text-white">Need a Bespoke Solution Not Listed Here?</h3>
            <p className="text-slate-400 font-body text-sm leading-relaxed">
              Every project has unique challenges. I can craft API integrations, server configurations, database workflows, and bespoke single-page applications depending on your project scope.
            </p>
            <div className="pt-2">
              <button
                onClick={() => handleScrollTo('contact')}
                className="bg-primary hover:bg-primary/95 text-white font-semibold font-body px-8 py-3.5 rounded-xl text-sm transition-all shadow-xl shadow-primary/10 hover:shadow-primary/20"
              >
                Let's Discuss Scope
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
