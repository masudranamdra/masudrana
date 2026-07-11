'use client';

import React from 'react';
import { useAbout } from '../../context/AboutContext';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, Coffee, Camera, Compass, ShieldCheck, Cpu, Lightbulb, Send, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function AboutJourneyPage() {
  const { about, loading } = useAbout();

  // Placeholder data fallback if database fields are empty
  const defaultJourney = "From writing my first line of code to architecting complex scalable frontend applications, my journey has been fueled by an insatiable curiosity and a passion for solving real-world problems. I started as a self-taught developer tinkering with basic HTML/CSS, and quickly fell in love with the power of modern JS frameworks. Over the years, I've focused on building modular components, optimizing rendering performance, and implementing pixel-perfect designs.";
  
  const defaultLifestyle = "When I'm not glued to my IDE debugging complex logic, you'll find me exploring the great outdoors, capturing moments through my camera lens, and discovering the best local coffee shops. I believe that a healthy work-life balance is the key to sustained creativity and professional growth.";
  
  const defaultActivities = [
    "Tech Community Mentoring",
    "Open Source Contributions",
    "Photography & Traveling",
    "Fitness & Mindfulness"
  ];

  const defaultLifestyleImages = [
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=600&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&auto=format&fit=crop&q=60"
  ];

  const defaultCoreValues = [
    "Clean Code: Writing readable, maintainable, and self-documenting code.",
    "Performance: Ensuring fast load times and smooth rendering profiles.",
    "Accessibility (a11y): Crafting interfaces that everyone can use.",
    "User Experience: Designing intuitive flows and high-fidelity layouts.",
    "Continuous Learning: Always adapting to new standards and frameworks.",
    "Problem Solving: Breaking down complex challenges into modular solutions.",
    "Collaboration: Communicating clearly and supporting my team."
  ];

  const defaultCurrentFocus = [
    "React 19 & Next.js 16 App Router",
    "TypeScript & Type-Safe APIs",
    "Tailwind CSS v4 & Modern PostCSS styling",
    "Performance Profiling & Web Vitals"
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F7FB] dark:bg-slate-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2563EB]"></div>
      </div>
    );
  }

  if (!about) {
    return (
      <div className="min-h-screen bg-[#F5F7FB] dark:bg-slate-900 flex flex-col items-center justify-center text-center p-4">
        <h2 className="text-2xl font-bold mb-2">No Profile Data Found</h2>
        <Link href="/" className="text-blue-500 hover:underline">Back to Home</Link>
      </div>
    );
  }

  const name = about.name || "Masud Rana";
  const title = about.title || "Frontend Developer";
  const introduction = about.missionStatement || "I specialize in developing high-performance web applications using modern stacks.";
  const professionalSummary = about.professionalSummary || "Frontend Engineer focused on building fast, accessible, and clean user interfaces.";
  const whoIAm = about.whoIAm || "I am a frontend-focused developer who loves bringing designs to life with precise code and animations.";
  const philosophy = about.philosophy || "My philosophy is that simple code is better code. I write DRY, component-based frontend projects.";
  
  const coreValues = about.coreValues?.length ? about.coreValues : defaultCoreValues;
  const currentFocus = about.currentFocus?.length ? about.currentFocus : defaultCurrentFocus;
  const journeyText = about.fullDescription || defaultJourney;
  const lifestyleText = about.lifestyleText || defaultLifestyle;
  const lifestyleImages = about.lifestyleImages?.length 
    ? about.lifestyleImages.map(img => typeof img === 'string' ? img : img.url) 
    : defaultLifestyleImages;
  const activities = about.dailyLifeActivities?.length ? about.dailyLifeActivities : defaultActivities;

  return (
    <div className="min-h-screen bg-[#F5F7FB] dark:bg-[#0F172A] text-[#0F172A] dark:text-white transition-colors duration-300 flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-28 pb-20 relative overflow-hidden">
        
        {/* Background glow effects */}
        <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-blue-500/10 dark:bg-blue-600/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-0 w-[450px] h-[450px] bg-purple-500/10 dark:bg-purple-600/15 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Back Button */}
          <Link 
            href="/" 
            className="inline-flex items-center space-x-2 text-[#64748B] dark:text-slate-400 hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors mb-10 group bg-white dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 px-4 py-2 rounded-xl shadow-sm w-fit cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            <span className="font-semibold text-sm">Back to Home</span>
          </Link>

          {/* Section 1: Professional Introduction */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            <div className="lg:col-span-5">
              {about.imageUrl && (
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 aspect-square max-w-sm mx-auto">
                  <img 
                    src={about.imageUrl} 
                    alt={name} 
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
            
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#2563EB] dark:text-blue-400 font-mono block">Professional Profile</span>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                About <span className="text-[#2563EB] dark:text-blue-500">{name}</span>
              </h1>
              <p className="text-lg font-bold text-slate-600 dark:text-slate-400">
                {title}
              </p>
              <div className="h-1.5 w-16 bg-[#2563EB] dark:bg-blue-500 rounded-full" />
              <p className="text-base sm:text-lg leading-relaxed text-[#334155] dark:text-slate-300 font-light">
                {introduction}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Main Content Area */}
            <div className="lg:col-span-8 space-y-10">
              
              {/* Section 2 & 3: Professional Summary & Who I Am */}
              <motion.section 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-slate-800 p-8 sm:p-10 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-[#E2E8F0] dark:border-slate-700 transition-colors duration-300 space-y-6"
              >
                <div className="flex items-center space-x-3 pb-4 border-b border-[#E2E8F0] dark:border-slate-700">
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/30 text-[#2563EB] dark:text-blue-400 rounded-xl">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <h2 className="text-2xl font-bold tracking-tight">Who I Am & Professional Summary</h2>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-extrabold uppercase tracking-wider font-mono text-slate-400 mb-1">Professional Summary</h3>
                    <p className="text-base leading-relaxed text-[#334155] dark:text-slate-300 font-light">
                      {professionalSummary}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold uppercase tracking-wider font-mono text-slate-400 mb-1">Developer Mindset</h3>
                    <p className="text-base leading-relaxed text-[#334155] dark:text-slate-300 font-light">
                      {whoIAm}
                    </p>
                  </div>
                </div>
              </motion.section>

              {/* Section 4: Development Philosophy */}
              <motion.section 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-slate-800 p-8 sm:p-10 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-[#E2E8F0] dark:border-slate-700 transition-colors duration-300"
              >
                <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-[#E2E8F0] dark:border-slate-700">
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/30 text-[#2563EB] dark:text-blue-400 rounded-xl">
                    <Cpu className="h-6 w-6" />
                  </div>
                  <h2 className="text-2xl font-bold tracking-tight">Development Philosophy</h2>
                </div>
                <p className="text-base leading-relaxed text-[#334155] dark:text-slate-300 font-light">
                  {philosophy}
                </p>
              </motion.section>

              {/* Section 5: Core Values */}
              <motion.section 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-slate-800 p-8 sm:p-10 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-[#E2E8F0] dark:border-slate-700 transition-colors duration-300"
              >
                <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-[#E2E8F0] dark:border-slate-700">
                  <div className="p-3 bg-[#EFF6FF] dark:bg-blue-900/30 text-[#2563EB] dark:text-blue-400 rounded-xl">
                    <Lightbulb className="h-6 w-6" />
                  </div>
                  <h2 className="text-2xl font-bold tracking-tight">Core Values</h2>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {coreValues.map((val, idx) => {
                    const parts = val.split(':');
                    const valueTitle = parts[0];
                    const valueDesc = parts.slice(1).join(':').trim();
                    return (
                      <div key={idx} className="flex items-start space-x-3 p-4 bg-[#F5F7FB] dark:bg-slate-900/50 rounded-2xl border border-[#E2E8F0] dark:border-slate-700/50">
                        <CheckCircle2 className="h-5 w-5 text-[#2563EB] dark:text-blue-400 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-sm font-bold text-[#0F172A] dark:text-white">{valueTitle}</h4>
                          {valueDesc && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{valueDesc}</p>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.section>

              {/* Section 6: Professional Journey */}
              <motion.section 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-slate-800 p-8 sm:p-10 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-[#E2E8F0] dark:border-slate-700 transition-colors duration-300"
              >
                <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-[#E2E8F0] dark:border-slate-700">
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/30 text-[#2563EB] dark:text-blue-400 rounded-xl">
                    <BookOpen className="h-6 w-6" />
                  </div>
                  <h2 className="text-2xl font-bold tracking-tight">Professional Journey</h2>
                </div>
                <p className="text-base leading-relaxed text-[#334155] dark:text-slate-300 font-light whitespace-pre-wrap">
                  {journeyText}
                </p>
              </motion.section>

              {/* Section 8: Beyond Coding */}
              <motion.section 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-slate-800 p-8 sm:p-10 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-[#E2E8F0] dark:border-slate-700 transition-colors duration-300"
              >
                <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-[#E2E8F0] dark:border-slate-700">
                  <div className="p-3 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-xl">
                    <Coffee className="h-6 w-6" />
                  </div>
                  <h2 className="text-2xl font-bold tracking-tight">Beyond Coding</h2>
                </div>
                <p className="text-base leading-relaxed text-[#334155] dark:text-slate-300 font-light mb-8 whitespace-pre-wrap">
                  {lifestyleText}
                </p>
                
                {/* Image Grid */}
                {lifestyleImages.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {lifestyleImages.map((src, idx) => (
                      <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden group border border-[#E2E8F0] dark:border-slate-700">
                        <img 
                          src={src} 
                          alt={`Lifestyle image ${idx + 1}`} 
                          className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                          <span className="text-white text-xs font-semibold tracking-wider uppercase">Photo</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.section>

            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-10">
              
              {/* Section 7: Current Focus */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-[#E2E8F0] dark:border-slate-700 transition-colors duration-300"
              >
                <div className="flex items-center space-x-3 mb-6">
                  <div className="p-2.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl shrink-0">
                    <Cpu className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-bold tracking-tight">Current Focus</h3>
                </div>
                <ul className="space-y-3">
                  {currentFocus.map((focus, idx) => (
                    <li key={idx} className="flex items-center p-3.5 bg-[#F5F7FB] dark:bg-slate-900/50 rounded-xl border border-[#E2E8F0] dark:border-slate-700/50 hover:border-[#2563EB] dark:hover:border-blue-500 transition-colors group">
                      <div className="h-2 w-2 rounded-full bg-[#2563EB] dark:bg-blue-500 mr-3 shrink-0 group-hover:scale-125 transition-transform" />
                      <span className="text-xs font-semibold text-[#334155] dark:text-slate-300">{focus}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Hobbies / Interests */}
              {activities.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-[#E2E8F0] dark:border-slate-700 transition-colors duration-300"
                >
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="p-2.5 bg-[#EFF6FF] dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl shrink-0">
                      <Compass className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-bold tracking-tight">Interests</h3>
                  </div>
                  <ul className="space-y-3">
                    {activities.map((activity, idx) => (
                      <li key={idx} className="flex items-center p-3.5 bg-[#F5F7FB] dark:bg-slate-900/50 rounded-xl border border-[#E2E8F0] dark:border-slate-700/50 hover:border-[#2563EB] dark:hover:border-blue-500 transition-colors group">
                        <div className="h-2 w-2 rounded-full bg-[#2563EB] dark:bg-blue-500 mr-3 shrink-0 group-hover:scale-125 transition-transform" />
                        <span className="text-xs font-semibold text-[#334155] dark:text-slate-300">{activity}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {/* Section 9: Collaboration CTA */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] dark:from-blue-600 dark:to-blue-800 p-8 rounded-3xl shadow-lg shadow-blue-500/20 text-white relative overflow-hidden"
              >
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                <div className="relative z-10">
                  <Send className="h-8 w-8 mb-5 text-blue-200" />
                  <h3 className="text-2xl font-bold mb-3 tracking-tight">Let's Collaborate</h3>
                  <p className="text-xs text-blue-100 mb-8 font-light leading-relaxed">
                    I'm always open to discussing new projects, creative ideas or opportunities to build amazing digital experiences.
                  </p>
                  <Link 
                    href="/#contact"
                    className="flex justify-center w-full bg-white text-[#2563EB] font-bold py-3.5 px-4 rounded-xl hover:bg-slate-50 transition-colors shadow-md hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                  >
                    Let's Connect
                  </Link>
                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
