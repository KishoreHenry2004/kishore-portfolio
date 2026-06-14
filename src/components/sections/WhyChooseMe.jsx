import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Search, Zap, LayoutGrid, DollarSign } from 'lucide-react';

const benefits = [
  {
    icon: Smartphone,
    title: 'Responsive Design',
    description: '100% optimized for all screens. Your website will render beautifully and load instantly on mobile, tablet, and desktop viewports alike.',
    color: 'text-blue-600 bg-blue-50 border-blue-100',
  },
  {
    icon: Search,
    title: 'SEO Friendly',
    description: 'Built with proper semantic HTML5 tags, meta descriptors, and clean structures that enable search engine bots to easily index your site.',
    color: 'text-cyan-600 bg-cyan-50 border-cyan-100',
  },
  {
    icon: Zap,
    title: 'Fast Loading',
    description: 'Clean bundles, deferred scripts, and high asset compression result in Google Lighthouse performance scores consistently above 90.',
    color: 'text-amber-600 bg-amber-50 border-amber-100',
  },
  {
    icon: LayoutGrid,
    title: 'Modern UI',
    description: 'Coded with a state-of-the-art agency look. Utilizing HSL tailored gradients, rich typography, glassmorphism, and smooth animations.',
    color: 'text-purple-600 bg-purple-50 border-purple-100',
  },
  {
    icon: DollarSign,
    title: 'Affordable Pricing',
    description: 'Get world-class, premium agency-level code quality at freelance rates. Clear milestone deliverables with zero hidden costs.',
    color: 'text-emerald-600 bg-emerald-50 border-emerald-100',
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

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function WhyChooseMe() {
  return (
    <section id="why-me" className="py-24 bg-white relative overflow-hidden">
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
            Why Choose Me
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold font-heading text-secondary"
          >
            High-Performance Websites Coded for Conversions
          </motion.p>
        </div>

        {/* Benefits Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {benefits.map((benefit, index) => {
            const BenefitIcon = benefit.icon;
            
            // Adjust layouts for centering the last item or keeping it balanced
            const isLast = index === benefits.length - 1;

            return (
              <motion.div
                key={benefit.title}
                variants={itemVariants}
                className={`bg-white rounded-3xl p-8 border border-slate-100 shadow-md shadow-slate-100/30 flex flex-col justify-between hover:shadow-xl hover:border-slate-200 transition-all duration-300 ${
                  isLast ? 'md:col-span-2 lg:col-span-1 md:max-w-lg md:mx-auto lg:max-w-none' : ''
                }`}
              >
                <div className="space-y-4">
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border shrink-0 ${benefit.color}`}>
                    <BenefitIcon size={22} />
                  </div>
                  {/* Title */}
                  <h3 className="text-lg font-bold font-heading text-secondary">{benefit.title}</h3>
                  {/* Description */}
                  <p className="text-slate-600 font-body text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
