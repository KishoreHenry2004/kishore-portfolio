import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquareCode, Palette, Terminal, ShieldAlert, Rocket } from 'lucide-react';

const steps = [
  {
    phase: '01',
    icon: MessageSquareCode,
    title: 'Requirement Discussion',
    description: 'We explore your target goals, core pages, user journey paths, and milestone targets. This aligns design parameters with your business strategy.',
    color: 'text-blue-600 bg-blue-50 border-blue-100',
  },
  {
    phase: '02',
    icon: Palette,
    title: 'Design Mockups',
    description: 'I construct modern visual prototypes, mapping out clean font choices, HSL color palettes, components, and interactive desktop/mobile structures.',
    color: 'text-cyan-600 bg-cyan-50 border-cyan-100',
  },
  {
    phase: '03',
    icon: Terminal,
    title: 'Development Phase',
    description: 'Using modular React templates and Tailwind CSS, I program clean, semantically correct layouts, integrate APIs, and set up state management workflows.',
    color: 'text-purple-600 bg-purple-50 border-purple-100',
  },
  {
    phase: '04',
    icon: ShieldAlert,
    title: 'Rigorous Testing',
    description: 'The platform undergoes deep optimization checks, including cross-device responsiveness, browser compatibility, forms, and Lighthouse auditing (>90 score).',
    color: 'text-amber-600 bg-amber-50 border-amber-100',
  },
  {
    phase: '05',
    icon: Rocket,
    title: 'Deployment & Launch',
    description: 'We launch on fast platforms like Vercel, linking custom domains, checking canonical URLs, configuring SSL certificates, and delivering project handoff.',
    color: 'text-emerald-600 bg-emerald-50 border-emerald-100',
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-lightGray relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold uppercase tracking-wider text-primary mb-3 font-heading"
          >
            My Workflow
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold font-heading text-secondary"
          >
            A Structured Path to Digital Excellence
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-slate-500 font-body text-base max-w-xl mx-auto"
          >
            Here is how we bring your project from a blank text canvas to a premium, production-ready website.
          </motion.p>
        </div>

        {/* Timeline Path */}
        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Line on Desktop */}
          <div className="absolute left-8 lg:left-1/2 top-4 bottom-4 w-0.5 bg-slate-200 -translate-x-1/2 hidden md:block"></div>

          {/* Timeline Nodes */}
          <div className="space-y-12 md:space-y-16">
            {steps.map((step, index) => {
              const StepIcon = step.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={step.phase}
                  className={`flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6 relative ${
                    isEven ? '' : 'md:flex-row-reverse'
                  }`}
                >
                  
                  {/* Step Info Content Box */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.6 }}
                    className="w-full md:w-[42%] bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-lg shadow-slate-200/20"
                  >
                    <div className="flex items-center space-x-3.5 mb-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 ${step.color}`}>
                        <StepIcon size={18} />
                      </div>
                      <h3 className="text-lg font-bold font-heading text-secondary">{step.title}</h3>
                    </div>
                    <p className="text-slate-600 font-body text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>

                  {/* Desktop Middle Node Badge */}
                  <div className="absolute left-8 lg:left-1/2 -translate-x-1/2 z-20 hidden md:flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4 }}
                      className="w-12 h-12 rounded-2xl bg-secondary text-white font-heading font-bold text-sm flex items-center justify-center shadow-lg border-4 border-white"
                    >
                      {step.phase}
                    </motion.div>
                  </div>

                  {/* Empty Spacer Column for Desktop */}
                  <div className="w-[42%] hidden md:block"></div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
