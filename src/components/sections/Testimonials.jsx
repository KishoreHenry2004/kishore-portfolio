import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Kishore built our SaaS startup landing page in record time. Our team was impressed by his attention to detail, code clarity, and speed. Our conversion rate increased by 25% since launching.",
    name: "Sarah Jenkins",
    role: "Co-Founder, Bloom Startups",
    rating: 5,
    avatarColor: "bg-blue-100 text-blue-600",
    initials: "SJ",
  },
  {
    quote: "Working with Kishore on our online coffee store was seamless. He integrated Stripe payments and catalog search filtering flawlessly. The UI is clean and our customers love the shopping flow.",
    name: "Marcus Chen",
    role: "Founder, Chen Coffee Co.",
    rating: 5,
    avatarColor: "bg-emerald-100 text-emerald-600",
    initials: "MC",
  },
  {
    quote: "Kishore helped restructure our educational portal. The interface is now extremely intuitive, responsive across mobile, and loads in under 2 seconds. Outstanding development work.",
    name: "Dr. Emily Robinson",
    role: "Director, EduPath Academy",
    rating: 5,
    avatarColor: "bg-purple-100 text-purple-600",
    initials: "ER",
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
    transition: { duration: 0.5 },
  },
};

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-lightGray relative overflow-hidden">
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
            Client Reviews
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold font-heading text-secondary"
          >
            What Happy Clients Say About My Work
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={cardVariants}
              className="bg-white rounded-3xl p-8 border border-slate-100 shadow-lg shadow-slate-200/10 flex flex-col justify-between relative group hover:border-primary/20 transition-all duration-300"
            >
              {/* Quote Mark Icon */}
              <div className="absolute top-6 right-6 text-slate-100 group-hover:text-primary/10 transition-colors pointer-events-none">
                <Quote size={40} className="fill-current" />
              </div>

              <div className="space-y-4">
                {/* Rating */}
                <div className="flex items-center space-x-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-slate-600 font-body text-sm leading-relaxed relative z-10 italic">
                  "{t.quote}"
                </p>
              </div>

              {/* User Bio */}
              <div className="flex items-center space-x-4 mt-8 pt-6 border-t border-slate-50">
                <div className={`w-11 h-11 rounded-full flex items-center justify-center font-heading font-bold text-sm shrink-0 ${t.avatarColor}`}>
                  {t.initials}
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-secondary text-sm">
                    {t.name}
                  </h4>
                  <p className="text-xs text-slate-400 font-body mt-0.5">
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
