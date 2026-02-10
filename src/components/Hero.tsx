'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useApp } from '@/context/AppContext';

const Hero = () => {
  const { language } = useApp();

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content - Main Headline */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full mb-8"
            >
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-white/90">
                {language === 'fa' ? 'آماده برای همکاری' : 'You design. We Collaborate.'}
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
            >
              {language === 'fa' ? (
                <>
                  ما به برندها کمک می‌کنیم
                  <br />
                  <span className="gradient-text">رشد کنند</span>
                  <br />
                  <span className="text-white/60">سریع‌تر</span>
                </>
              ) : (
                <>
                  We help brands
                  <br />
                  <span className="gradient-text">Grow</span>
                  <br />
                  <span className="text-white/60">Faster</span>
                </>
              )}
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-white/70 mb-10 max-w-xl mx-auto lg:mx-0"
            >
              {language === 'fa' 
                ? 'ایجاد تجربیات دیجیتال منحصر به فرد که برند شما را متمایز می‌کند. از مفهوم تا اجرا.'
                : 'Creating unique digital experiences that make your brand stand out. From concept to execution.'}
            </motion.p>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <a
                href="#portfolio"
                className="inline-block px-8 py-3 glass-card glass-card-hover rounded-full font-medium text-white border border-white/30"
              >
                {language === 'fa' ? 'شروع یک پروژه' : 'Start a Project'}
              </a>
            </motion.div>
          </motion.div>

          {/* Right Content - Floating Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block h-[600px]"
          >
            {/* "Why us?" Card - Top Left */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className="absolute top-0 left-0 glass-card rounded-2xl p-6 w-64 animate-float"
            >
              <h3 className="text-xl font-bold text-white mb-4">
                {language === 'fa' ? 'چرا ما؟' : 'Why us?'}
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="text-3xl font-bold text-white mb-1">542+</div>
                  <div className="text-sm text-white/60">
                    {language === 'fa' ? 'پول جمع‌آوری شده' : 'Money raised'}
                  </div>
                  <div className="text-xs text-white/40">
                    {language === 'fa' ? 'تضمین شده توسط ۲.۵M سرمایه‌گذاران' : 'Guaranteed by 2.5M investors'}
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-1">200+</div>
                  <div className="text-sm text-white/60">
                    {language === 'fa' ? 'مشتری راضی' : 'Satisfied client'}
                  </div>
                  <div className="text-xs text-white/40">
                    {language === 'fa' ? 'تجربه‌های عالی تضمین شده' : 'Guaranteed great experiences'}
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-1">10+</div>
                  <div className="text-sm text-white/60">
                    {language === 'fa' ? 'جایزه یونیکورن' : 'Unicorn award'}
                  </div>
                  <div className="text-xs text-white/40">
                    {language === 'fa' ? 'دستیابی با نتایج فوق‌العاده' : 'Powered by outstanding results'}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* "Services" Card - Middle Right */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
              className="absolute top-32 right-0 glass-card rounded-2xl p-6 w-56 animate-float-delayed"
            >
              <h3 className="text-xl font-bold text-white mb-4">
                {language === 'fa' ? 'خدمات' : 'Services'}
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <span className="text-sm">🎨</span>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">
                      {language === 'fa' ? 'برندینگ' : 'Branding'}
                    </div>
                    <div className="text-xs text-white/50">
                      {language === 'fa' ? 'هویت برند قوی' : 'Building brands from scratch'}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center">
                    <span className="text-sm">💻</span>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">
                      {language === 'fa' ? 'طراحی UI/UX' : 'UI/UX design'}
                    </div>
                    <div className="text-xs text-white/50">
                      {language === 'fa' ? 'تجربه کاربری عالی' : 'Create experience for end users'}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-pink-500/20 flex items-center justify-center">
                    <span className="text-sm">✏️</span>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">
                      {language === 'fa' ? 'طراحی گرافیک' : 'Graphics design'}
                    </div>
                    <div className="text-xs text-white/50">
                      {language === 'fa' ? 'ایجاد گرافیک‌های شگفت‌انگیز' : 'Create amazing visually'}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                    <span className="text-sm">🎬</span>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">
                      {language === 'fa' ? 'طراحی سه‌بعدی' : '3D design'}
                    </div>
                    <div className="text-xs text-white/50">
                      {language === 'fa' ? 'دنیای سه‌بعدی بسازید' : 'Bringing ideas to life in 3D'}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* "Our work" Card - Bottom */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 }}
              className="absolute bottom-0 left-1/4 glass-card rounded-2xl p-4 w-80"
            >
              <h3 className="text-lg font-bold text-white mb-3">
                {language === 'fa' ? 'نمونه کارها' : 'Our work'}
              </h3>
              <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-4 h-40 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">🎨</div>
                  <div className="text-white font-medium">
                    {language === 'fa' ? 'تحقیق جهان سه‌بعدی' : '3D World research'}
                  </div>
                  <div className="text-white/60 text-sm">
                    {language === 'fa' ? 'طراحی شگفت‌انگیز' : 'Amazing design'}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Stats Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 }}
              className="absolute top-1/2 right-1/4 glass-card rounded-2xl p-4 w-48"
            >
              <div className="text-2xl font-bold text-white mb-1">360+</div>
              <div className="text-sm text-white/60">
                {language === 'fa' ? 'پروژه تکمیل شده' : 'Project completed'}
              </div>
              <div className="text-xs text-white/40 mt-2">
                {language === 'fa' ? 'بازاریابی که نیازها را برآورده می‌کند' : 'IT marketing that moves the needle - every time.'}
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Section - Think. Create. Inspire. */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="text-center mt-32"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            {language === 'fa' ? (
              <>
                فکر کن. <span className="gradient-text">بساز.</span> الهام بخش.
              </>
            ) : (
              <>
                Think. <span className="gradient-text">Create.</span> Inspire.
              </>
            )}
          </h2>
          <p className="text-2xl md:text-3xl font-medium text-white/80 mb-6">
            {language === 'fa' ? 'بیایید با هم کار کنیم' : "Let's Work"} <span className="gradient-text">{language === 'fa' ? '' : 'Together'}</span>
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

export default Hero;
