import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, PhoneCall, Linkedin, Instagram, Send, CheckCircle, AlertCircle } from 'lucide-react';

const socialContacts = [
  {
    icon: Mail,
    label: 'Email Address',
    value: 'kishorehenryg@gmail.com',
    href: 'mailto:kishorehenryg@gmail.com',
    color: 'text-blue-600 bg-blue-50 border-blue-100',
  },
  {
    icon: PhoneCall,
    label: 'WhatsApp / Phone',
    value: '+1 (234) 567-890',
    href: 'https://wa.me/1234567890',
    color: 'text-emerald-600 bg-emerald-50 border-emerald-100',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn Profile',
    value: 'linkedin.com/in/kishorehenryg',
    href: 'https://linkedin.com',
    color: 'text-indigo-600 bg-indigo-50 border-indigo-100',
  },
  {
    icon: Instagram,
    label: 'Instagram Dev Blog',
    value: '@kishore.codes',
    href: 'https://instagram.com',
    color: 'text-pink-600 bg-pink-50 border-pink-100',
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    budget: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.projectType) newErrors.projectType = 'Please select a project type';
    if (!formData.message.trim()) newErrors.message = 'Message is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when editing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        projectType: '',
        budget: '',
        message: '',
      });
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      {/* Visual background details */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-primary/5 rounded-full filter blur-3xl opacity-60 pointer-events-none"></div>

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
            Get In Touch
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold font-heading text-secondary"
          >
            Let's Build Something Awesome Together
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-slate-500 font-body text-base max-w-xl mx-auto"
          >
            Have a project in mind, need a developer, or want to discuss pricing options? Drop a message below!
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column - Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-bold font-heading text-secondary mb-4">Contact Information</h3>
            <p className="text-slate-600 font-body text-sm leading-relaxed mb-6">
              Feel free to use the contact form, send an email, or start a chat on WhatsApp. I am responsive to business inquiries and will get back to you within 24 hours.
            </p>

            <div className="space-y-4">
              {socialContacts.map((contact) => {
                const Icon = contact.icon;
                return (
                  <a
                    key={contact.label}
                    href={contact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-4 p-4 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200 transition-all duration-200 bg-white group"
                  >
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center border shrink-0 ${contact.color}`}>
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 font-heading font-semibold uppercase tracking-wider">
                        {contact.label}
                      </p>
                      <p className="text-sm font-semibold text-secondary font-body mt-0.5 group-hover:text-primary transition-colors">
                        {contact.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Column - Validation Form */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50 rounded-3xl p-6 sm:p-10 border border-slate-100 shadow-md">
              <h3 className="text-lg font-bold font-heading text-secondary mb-6">Send an Inquiry</h3>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-semibold text-slate-500 font-heading">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-sm font-body text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${
                      errors.name ? 'border-red-500 focus:border-red-500' : 'border-slate-200 focus:border-primary'
                    }`}
                    placeholder="John Doe"
                  />
                  {errors.name && (
                    <p className="text-xs text-red-500 font-body flex items-center gap-1 mt-1">
                      <AlertCircle size={12} />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-semibold text-slate-500 font-heading">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-sm font-body text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${
                      errors.email ? 'border-red-500 focus:border-red-500' : 'border-slate-200 focus:border-primary'
                    }`}
                    placeholder="john@example.com"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-500 font-body flex items-center gap-1 mt-1">
                      <AlertCircle size={12} />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Project Type Grid Options */}
                <div className="space-y-1.5">
                  <label htmlFor="projectType" className="text-xs font-semibold text-slate-500 font-heading">
                    Project Type
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-sm font-body text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${
                      errors.projectType ? 'border-red-500 focus:border-red-500' : 'border-slate-200 focus:border-primary'
                    }`}
                  >
                    <option value="">Select a category...</option>
                    <option value="business">Business Website</option>
                    <option value="blog">Blog Website</option>
                    <option value="dashboard">Dashboard Development</option>
                    <option value="ecommerce">E-Commerce Store</option>
                    <option value="custom">Custom Web App</option>
                  </select>
                  {errors.projectType && (
                    <p className="text-xs text-red-500 font-body flex items-center gap-1 mt-1">
                      <AlertCircle size={12} />
                      <span>{errors.projectType}</span>
                    </p>
                  )}
                </div>

                {/* Budget Range Option */}
                <div className="space-y-1.5">
                  <label htmlFor="budget" className="text-xs font-semibold text-slate-500 font-heading">
                    Approximate Budget (USD)
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm font-body text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  >
                    <option value="">Select a range...</option>
                    <option value="1k-3k">$1,000 - $3,000</option>
                    <option value="3k-5k">$3,000 - $5,000</option>
                    <option value="5k-10k">$5,000 - $10,000</option>
                    <option value="10k+">$10,000+</option>
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-semibold text-slate-500 font-heading">
                    Project Requirements / Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-sm font-body text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${
                      errors.message ? 'border-red-500 focus:border-red-500' : 'border-slate-200 focus:border-primary'
                    }`}
                    placeholder="Briefly describe your project details, features, and timeline hopes..."
                  />
                  {errors.message && (
                    <p className="text-xs text-red-500 font-body flex items-center gap-1 mt-1">
                      <AlertCircle size={12} />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary/95 disabled:bg-primary/50 text-white font-medium font-body py-4 px-6 rounded-xl text-sm transition-all shadow-lg shadow-primary/10 hover:shadow-primary/20 flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin"></div>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>Submit Inquiry</span>
                    </>
                  )}
                </button>

                {/* Animated status overlays */}
                <AnimatePresence>
                  {submitSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 flex items-start space-x-3 text-emerald-800 mt-4"
                    >
                      <CheckCircle size={20} className="text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-heading font-semibold text-sm">Message Sent Successfully!</p>
                        <p className="font-body text-xs text-emerald-600 mt-0.5">Thank you for your inquiry. Kishore will respond to your email shortly.</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
