'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiTwitter, FiLinkedin, FiInstagram } from 'react-icons/fi';
import { useApp } from '@/context/AppContext';

const Footer = () => {
  const { language } = useApp();

  const socialLinks = [
    { icon: FiGithub, href: '#', label: 'GitHub' },
    { icon: FiTwitter, href: '#', label: 'Twitter' },
    { icon: FiLinkedin, href: '#', label: 'LinkedIn' },
    { icon: FiInstagram, href: '#', label: 'Instagram' },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Glowlytics</h3>
            <p className="text-white/70 mb-6">
              {language === 'fa' 
                ? 'ما به برندها کمک می‌کنیم تا سریع‌تر رشد کنند'
                : 'We help brands grow faster with creative solutions'}
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">
              {language === 'fa' ? 'لینک‌های سریع' : 'Quick Links'}
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-white/70 hover:text-white transition-colors">
                  {language === 'fa' ? 'درباره ما' : 'About'}
                </a>
              </li>
              <li>
                <a href="#services" className="text-white/70 hover:text-white transition-colors">
                  {language === 'fa' ? 'خدمات' : 'Services'}
                </a>
              </li>
              <li>
                <a href="#portfolio" className="text-white/70 hover:text-white transition-colors">
                  {language === 'fa' ? 'نمونه کارها' : 'Portfolio'}
                </a>
              </li>
              <li>
                <a href="#contact" className="text-white/70 hover:text-white transition-colors">
                  {language === 'fa' ? 'تماس' : 'Contact'}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">
              {language === 'fa' ? 'اطلاعات تماس' : 'Contact Info'}
            </h4>
            <ul className="space-y-2 text-white/70">
              <li>hello@glowlytics.com</li>
              <li>+1 (234) 567-890</li>
              <li>{language === 'fa' ? 'تهران، ایران' : 'San Francisco, CA'}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/60 text-sm">
            © 2024 Glowlytics. {language === 'fa' ? 'تمامی حقوق محفوظ است' : 'All rights reserved'}
          </p>
          <div className="flex gap-6 text-sm text-white/60">
            <a href="#" className="hover:text-white transition-colors">
              {language === 'fa' ? 'حریم خصوصی' : 'Privacy Policy'}
            </a>
            <a href="#" className="hover:text-white transition-colors">
              {language === 'fa' ? 'شرایط استفاده' : 'Terms of Service'}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
