import React from 'react';
import { motion } from 'framer-motion';
import { Layout, ShieldCheck, Palette, Code2 } from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: Layout,
    color: 'text-blue-600 bg-blue-50',
    skills: [
      { name: 'HTML', level: '95%', color: 'bg-orange-500' },
      { name: 'CSS', level: '90%', color: 'bg-blue-500' },
      { name: 'JavaScript', level: '92%', color: 'bg-yellow-500' },
      { name: 'React', level: '94%', color: 'bg-cyan-500' },
    ],
  },
  {
    title: 'Backend & Hosting',
    icon: ShieldCheck,
    color: 'text-emerald-600 bg-emerald-50',
    skills: [
      { name: 'Python', level: '85%', color: 'bg-blue-600' },
      { name: 'Git', level: '88%', color: 'bg-red-500' },
      { name: 'GitHub', level: '90%', color: 'bg-slate-800' },
      { name: 'Vercel', level: '92%', color: 'bg-black' },
    ],
  },
  {
    title: 'Design & Modeling',
    icon: Palette,
    color: 'text-purple-600 bg-purple-50',
    skills: [
      { name: 'Photoshop', level: '78%', color: 'bg-blue-800' },
      { name: 'Blender', level: '75%', color: 'bg-orange-400' },
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const categoryVariants = {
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

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-lightGray relative overflow-hidden">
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
            Technical Stack
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold font-heading text-secondary"
          >
            A Curated Arsenal of Modern Technologies
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-slate-500 font-body text-base max-w-xl mx-auto"
          >
            I choose performant libraries and design pipelines to ensure code scale, responsive layouts, and quick deployment pipelines.
          </motion.p>
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {skillCategories.map((category) => {
            const CategoryIcon = category.icon;
            return (
              <motion.div
                key={category.title}
                variants={categoryVariants}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-md shadow-slate-200/20 flex flex-col"
              >
                {/* Category Header */}
                <div className="flex items-center space-x-3.5 mb-8">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${category.color} shrink-0`}>
                    <CategoryIcon size={22} />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold font-heading text-secondary">
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="space-y-6 flex-1">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex justify-between items-center text-xs font-body text-slate-700 font-medium">
                        <span className="flex items-center space-x-1.5">
                          <Code2 size={13} className="text-slate-400" />
                          <span>{skill.name}</span>
                        </span>
                        <span className="text-slate-400 font-bold">{skill.level}</span>
                      </div>
                      
                      {/* Progress bar container */}
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: skill.level }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                          className={`h-full ${skill.color} rounded-full`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
