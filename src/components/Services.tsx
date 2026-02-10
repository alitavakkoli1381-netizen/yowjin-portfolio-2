'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useApp } from '@/context/AppContext';

const Services = () => {
  const { language } = useApp();

  const services = [
    {
      icon: '🎨',
      title: language === 'fa' ? 'برندینگ' : 'Branding',
      description: language === 'fa' ? 'ساخت برندهای قوی از صفر' : 'Building brands from scratch',
      details: language === 'fa' ? 'خدمات هوشمند برای نتایج واقعی کسب‌وکار' : 'Smart services tailored for real business results.',
    },
    {
      icon: '💻',
      title: language === 'fa' ? 'طراحی UI/UX' : 'UI/UX design',
      description: language === 'fa' ? 'ایجاد تجربه برای کاربران نهایی' : 'Create experience for end users',
      details: language === 'fa' ? 'خدمات هوشمند برای نتایج واقعی کسب‌وکار' : 'Smart services tailored for real business results.',
    },
    {
      icon: '✏️',
      title: language === 'fa' ? 'طراحی گرافیک' : 'Graphics design',
      description: language === 'fa' ? 'ایجاد تصاویر شگفت‌انگیز' : 'Create amazing visually',
      details: language === 'fa' ? 'خدمات هوشمند برای نتایج واقعی کسب‌وکار' : 'Smart services tailored for real business results.',
    },
    {
      icon: '🎬',
      title: language === 'fa' ? 'طراحی سه‌بعدی' : '3D design',
      description: language === 'fa' ? 'زنده کردن ایده‌ها در سه بعد' : 'Bringing ideas to life in 3D',
      details: language === 'fa' ? 'خدمات هوشمند برای نتایج واقعی کسب‌وکار' : 'Smart services tailored for real business results.',
    },
  ];

  return (
    <section id="services" className="py-32 relative overflow-hidden">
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
              {language === 'fa' ? 'خدمات' : 'Services'}
            </h2>
          </div>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            {language === 'fa' 
              ? 'خدمات حرفه‌ای برای رشد برند شما'
              : 'Professional services to grow your brand'}
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card glass-card-hover rounded-2xl p-6 group"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center mb-6 text-3xl group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {service.title}
              </h3>
              <p className="text-white/70 mb-4 text-sm">
                {service.description}
              </p>
              <p className="text-white/50 text-xs">
                {service.details}
              </p>
              <button className="mt-6 px-6 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-sm text-white transition-all">
                {language === 'fa' ? 'اطلاعات بیشتر' : 'Read More'}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <p className="text-white/60 mb-4">
            {language === 'fa' 
              ? 'بازاریابی که نیازها را برآورده می‌کند - هر بار.'
              : 'Marketing that moves the needle — every time.'}
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-3 glass-card glass-card-hover rounded-full font-medium text-white border border-white/30"
          >
            {language === 'fa' ? 'شروع یک پروژه' : 'Start a Project'}
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
