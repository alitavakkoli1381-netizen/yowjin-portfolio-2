'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useApp } from '@/context/AppContext';

const About = () => {
  const { language } = useApp();

  const stats = [
    { value: '542+', label: language === 'fa' ? 'بودجه جذب شده' : 'Money raised' },
    { value: '200+', label: language === 'fa' ? 'مشتری راضی' : 'Satisfied client' },
    { value: '10+', label: language === 'fa' ? 'جایزه یونیکورن' : 'Unicorn award' },
    { value: '360+', label: language === 'fa' ? 'پروژه تکمیل شده' : 'Project completed' },
  ];

  return (
    <section id="about" className="py-32 relative overflow-hidden">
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
              {language === 'fa' ? 'چرا ما؟' : 'Why us?'}
            </h2>
          </div>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            {language === 'fa' 
              ? 'ما به برندها کمک می‌کنیم تا سریع‌تر رشد کنند'
              : 'We help brands grow faster with proven results'}
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card glass-card-hover rounded-2xl p-8 text-center"
            >
              <div className="text-5xl font-bold gradient-text mb-3">
                {stat.value}
              </div>
              <div className="text-white/70">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass-card rounded-3xl p-12">
            <h3 className="text-3xl font-bold text-white mb-6 text-center">
              {language === 'fa' ? 'داستان ما' : 'Our Story'}
            </h3>
            <p className="text-white/70 text-lg leading-relaxed text-center">
              {language === 'fa' 
                ? 'ما یک تیم خلاق و پرشور هستیم که به کمک به برندها برای دستیابی به اهدافشان اختصاص داده‌ایم. با بیش از ۵ سال تجربه در صنعت طراحی و توسعه، ما صدها پروژه موفق را به اتمام رسانده‌ایم و به برندهای بزرگ و کوچک کمک کرده‌ایم تا رشد کنند.'
                : 'We are a passionate creative team dedicated to helping brands achieve their goals. With over 5 years of experience in the design and development industry, we have completed hundreds of successful projects and helped both large and small brands grow.'}
            </p>
            <div className="flex justify-center mt-8">
              <a
                href="#contact"
                className="px-8 py-3 glass-card glass-card-hover rounded-full font-medium text-white border border-white/30"
              >
                {language === 'fa' ? 'با ما کار کنید' : 'Work With Us'}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
