'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '@/context/AppContext';

const Portfolio = () => {
  const { language } = useApp();
  const [activeProject, setActiveProject] = useState(0);

  const projects = [
    {
      title: language === 'fa' ? 'تحقیق جهان سه‌بعدی' : '3D World research',
      subtitle: language === 'fa' ? 'طراحی شگفت‌انگیز' : 'Amazing design',
      category: 'UI/UX',
      image: '🎨',
      color: 'from-blue-500/20 to-purple-500/20',
    },
    {
      title: language === 'fa' ? 'پلتفرم تجارت الکترونیک' : 'E-commerce Platform',
      subtitle: language === 'fa' ? 'تجربه خرید مدرن' : 'Modern Shopping Experience',
      category: 'Web Design',
      image: '🛍️',
      color: 'from-pink-500/20 to-orange-500/20',
    },
    {
      title: language === 'fa' ? 'اپلیکیشن موبایل' : 'Mobile App',
      subtitle: language === 'fa' ? 'رابط کاربری زیبا' : 'Beautiful Interface',
      category: 'Mobile',
      image: '📱',
      color: 'from-green-500/20 to-teal-500/20',
    },
    {
      title: language === 'fa' ? 'هویت برند' : 'Brand Identity',
      subtitle: language === 'fa' ? 'طراحی هویت بصری' : 'Visual Identity Design',
      category: 'Branding',
      image: '🎯',
      color: 'from-yellow-500/20 to-red-500/20',
    },
  ];

  return (
    <section id="portfolio" className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-block glass-card rounded-full px-6 py-3 mb-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              {language === 'fa' ? 'نمونه کارها' : 'Our work'}
            </h2>
          </div>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            {language === 'fa' 
              ? 'مجموعه‌ای از پروژه‌های موفق ما'
              : 'A collection of our successful projects'}
          </p>
        </motion.div>

        {/* Project Showcase */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Project Display */}
          <motion.div
            key={activeProject}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className={`relative rounded-3xl overflow-hidden bg-gradient-to-br ${projects[activeProject].color} p-12 h-[400px] flex items-center justify-center glass-card`}>
              <div className="text-center">
                <div className="text-8xl mb-6">{projects[activeProject].image}</div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {projects[activeProject].title}
                </h3>
                <p className="text-white/70">
                  {projects[activeProject].subtitle}
                </p>
              </div>
            </div>
            {/* Navigation Arrows */}
            <div className="flex gap-4 mt-6 justify-center">
              <button
                onClick={() => setActiveProject(activeProject === 0 ? projects.length - 1 : activeProject - 1)}
                className="w-12 h-12 glass-card glass-card-hover rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
              >
                ←
              </button>
              <button
                onClick={() => setActiveProject(activeProject === projects.length - 1 ? 0 : activeProject + 1)}
                className="w-12 h-12 glass-card glass-card-hover rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
              >
                →
              </button>
            </div>
          </motion.div>

          {/* Project List */}
          <div className="space-y-4">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setActiveProject(index)}
                className={`p-6 rounded-2xl cursor-pointer transition-all ${
                  activeProject === index
                    ? 'glass-card border-2 border-white/40'
                    : 'bg-white/5 border border-white/10 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="text-4xl">{project.image}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-lg font-bold text-white">
                        {project.title}
                      </h4>
                      <span className="px-3 py-1 bg-blue-500/20 rounded-full text-xs text-blue-300">
                        {project.category}
                      </span>
                    </div>
                    <p className="text-white/60 text-sm">
                      {project.subtitle}
                    </p>
                  </div>
                  {activeProject === index && (
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <button className="px-8 py-3 glass-card glass-card-hover rounded-full font-medium text-white border border-white/30">
            {language === 'fa' ? 'مشاهده همه' : 'See All'}
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
