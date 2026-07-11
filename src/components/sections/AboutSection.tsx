'use client';

import React from 'react';
import { useAbout } from '../../context/AboutContext';
import { motion } from 'framer-motion';
import { FileDown, ArrowRight, Mail, MapPin } from 'lucide-react';
import Link from 'next/link';

interface AboutSectionProps {
  isHomepage?: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ isHomepage = true }) => {
  const { about, loading } = useAbout();

  if (loading) {
    return (
      <section className="py-32 flex justify-center items-center">
        <div className="animate-pulse h-8 w-32 bg-slate-200 dark:bg-slate-700 rounded-xl" />
      </section>
    );
  }

  if (!about) {
    return (
      <section className="py-24 sm:py-32 bg-[#F5F7FB] dark:bg-[#0F172A] flex flex-col justify-center items-center text-center px-4 border-y border-slate-200 dark:border-slate-800 border-dashed">
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">About Section is Empty</h3>
        <p className="text-slate-500 dark:text-slate-400">Please go to your Admin Panel and setup the About section to display it here.</p>
      </section>
    );
  }

  return (
    <section 
      id="about" 
      className={`relative py-24 sm:py-32 overflow-hidden transition-colors duration-300 ${about.backgroundColor || 'bg-[#F5F7FB] dark:bg-[#0F172A]'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Area */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          {about.subtitle && (
            <span className={`text-[10px] sm:text-xs font-semibold uppercase tracking-widest font-mono ${about.accentColor || 'text-blue-600 dark:text-blue-400'}`}>
              {about.subtitle}
            </span>
          )}
          {about.title && (
            <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight ${about.textColor || 'text-slate-900 dark:text-white'}`}>
              {about.title}
            </h2>
          )}
          <div className={`h-1 w-12 rounded-full mx-auto ${about.accentColor ? about.accentColor.replace('text-', 'bg-') : 'bg-blue-600 dark:bg-blue-500'}`} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left side: Photo */}
          <div className="lg:col-span-5">
            {about.imageUrl && (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 group"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 opacity-60" />
                <img 
                  src={about.imageUrl} 
                  alt={about.name || "About"} 
                  className="w-full h-[400px] sm:h-[480px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Name & Title Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent flex flex-col justify-end">
                  <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                  >
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-1">
                      {about.name || 'Masud Rana'}
                    </h3>
                    <p className={`text-sm sm:text-base font-medium ${about.accentColor || 'text-blue-400'}`}>
                      {about.title || 'Frontend Developer'}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Right side: Texts, Summary & Contact */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Professional Introduction */}
            <div className="space-y-4">
              <h3 className="text-3xl font-extrabold text-blue-600 dark:text-blue-400">
                {about.name || 'Masud Rana'}
              </h3>
              <p className={`text-base leading-relaxed ${about.textColor ? about.textColor.replace('text-', 'text-opacity-80 text-') : 'text-slate-700 dark:text-slate-300'}`}>
                {about.missionStatement || 'Professional Frontend Developer.'}
              </p>
            </div>

            {/* Professional Summary */}
            {about.professionalSummary && (
              <div className="space-y-3 pt-2">
                <h4 className={`text-sm font-extrabold uppercase tracking-wider font-mono ${about.textColor || 'text-slate-900 dark:text-white'}`}>
                  Professional Summary
                </h4>
                <p className={`text-sm leading-relaxed ${about.textColor ? about.textColor.replace('text-', 'text-opacity-70 text-') : 'text-slate-600 dark:text-slate-400'}`}>
                  {about.professionalSummary}
                </p>
              </div>
            )}

            {/* Contact Info (if available) */}
            {(about.email || about.location) && (
              <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <h4 className={`text-xs font-extrabold uppercase tracking-wider font-mono ${about.textColor || 'text-slate-900 dark:text-white'}`}>
                  Contact & Location
                </h4>
                <div className="flex flex-wrap gap-6 text-sm">
                  {about.email && (
                    <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
                      <Mail className="h-4.5 w-4.5 text-blue-500" />
                      <span>{about.email}</span>
                    </div>
                  )}
                  {about.location && (
                    <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
                      <MapPin className="h-4.5 w-4.5 text-blue-500" />
                      <span>{about.location}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="pt-6 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="inline-flex items-center space-x-2.5 px-6 py-3 rounded-xl font-bold bg-white dark:bg-slate-800 text-[#0F172A] dark:text-white border border-[#E2E8F0] dark:border-slate-700 hover:border-[#2563EB] dark:hover:border-blue-500 hover:text-[#2563EB] dark:hover:text-blue-400 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-sm cursor-pointer"
              >
                <span>Read Full Story</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              {about.resumeUrl && (
                <a
                  href={about.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2.5 px-6 py-3 rounded-xl font-bold text-white bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-blue-600 dark:hover:bg-blue-500 shadow-lg shadow-blue-500/20 dark:shadow-blue-900/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                >
                  <FileDown className="h-4 w-4" />
                  <span>Download CV</span>
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
