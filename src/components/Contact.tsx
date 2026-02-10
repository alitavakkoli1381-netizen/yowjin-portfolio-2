'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import { useApp } from '@/context/AppContext';

const Contact = () => {
  const { language } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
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
              {language === 'fa' ? 'تماس با ما' : 'Contact'}
            </h2>
          </div>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            {language === 'fa' 
              ? 'آماده شروع پروژه بعدی شما هستیم'
              : "Ready to start your next project"}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="glass-card rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">
                {language === 'fa' ? 'اطلاعات تماس' : 'Get in Touch'}
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                    <FiMail className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-white font-medium mb-1">
                      {language === 'fa' ? 'ایمیل' : 'Email'}
                    </div>
                    <a href="mailto:hello@glowlytics.com" className="text-white/70 hover:text-white transition-colors">
                      hello@glowlytics.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                    <FiPhone className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <div className="text-white font-medium mb-1">
                      {language === 'fa' ? 'تلفن' : 'Phone'}
                    </div>
                    <a href="tel:+1234567890" className="text-white/70 hover:text-white transition-colors">
                      +1 (234) 567-890
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-pink-500/20 flex items-center justify-center flex-shrink-0">
                    <FiMapPin className="w-5 h-5 text-pink-400" />
                  </div>
                  <div>
                    <div className="text-white font-medium mb-1">
                      {language === 'fa' ? 'آدرس' : 'Address'}
                    </div>
                    <p className="text-white/70">
                      {language === 'fa' ? 'تهران، ایران' : 'San Francisco, CA'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Info Card */}
            <div className="glass-card rounded-2xl p-8">
              <h4 className="text-xl font-bold text-white mb-4">
                {language === 'fa' ? 'چرا با ما کار کنید؟' : 'Why Work With Us?'}
              </h4>
              <ul className="space-y-3 text-white/70">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                  {language === 'fa' ? 'پاسخگویی سریع' : 'Fast Response Time'}
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                  {language === 'fa' ? 'کیفیت برتر' : 'Top Quality Work'}
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-pink-400 rounded-full"></span>
                  {language === 'fa' ? 'قیمت منصفانه' : 'Fair Pricing'}
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                  {language === 'fa' ? 'پشتیبانی ۲۴/۷' : '24/7 Support'}
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">
                {language === 'fa' ? 'پیام خود را ارسال کنید' : 'Send us a Message'}
              </h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-white mb-2 text-sm">
                    {language === 'fa' ? 'نام شما' : 'Your Name'}
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-white/50 focus:border-white/40 focus:outline-none transition-colors"
                    placeholder={language === 'fa' ? 'نام کامل' : 'John Doe'}
                    required
                  />
                </div>

                <div>
                  <label className="block text-white mb-2 text-sm">
                    {language === 'fa' ? 'ایمیل' : 'Email'}
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-white/50 focus:border-white/40 focus:outline-none transition-colors"
                    placeholder={language === 'fa' ? 'ایمیل شما' : 'john@example.com'}
                    required
                  />
                </div>

                <div>
                  <label className="block text-white mb-2 text-sm">
                    {language === 'fa' ? 'پیام' : 'Message'}
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={6}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-white/50 focus:border-white/40 focus:outline-none transition-colors resize-none"
                    placeholder={language === 'fa' ? 'پیام خود را بنویسید...' : 'Your message here...'}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 glass-card glass-card-hover rounded-full font-medium text-white border border-white/30 flex items-center justify-center gap-2 group"
                >
                  {language === 'fa' ? 'ارسال پیام' : 'Send Message'}
                  <FiSend className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
