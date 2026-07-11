'use client';

import React, { useState, useEffect } from 'react';
import API from '../../../lib/api';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, Loader2, Save, User, Plus, Trash2, Camera, Compass } from 'lucide-react';

export default function AboutAdmin() {
  const [formFields, setFormFields] = useState({
    name: '',
    title: '',
    subtitle: '',
    missionStatement: '',
    fullDescription: '',
    imageUrl: '',
    resumeUrl: '',
    stats: [] as { label: string; value: string; icon: string; description: string; colorClass: string }[],
    highlights: [] as string[],
    lifestyleText: '',
    dailyLifeActivities: [] as string[],
    lifestyleImages: [] as { url: string; publicId: string }[],
    backgroundColor: '',
    textColor: '',
    accentColor: '',
    // New Professional Fields
    professionalSummary: '',
    whoIAm: '',
    philosophy: '',
    coreValues: [] as string[],
    currentFocus: [] as string[],
    email: '',
    location: ''
  });
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [toastMsg, setToastMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const triggerToast = (text: string, type: 'success' | 'error' = 'success') => {
    setToastMsg({ text, type });
    setTimeout(() => setToastMsg(null), 3000);
  };

  useEffect(() => {
    fetchAbout();
  }, []);

  const fetchAbout = async () => {
    try {
      setIsLoading(true);
      const res = await API.get('/about');
      if (res.data && res.data.success) {
        const d = res.data.data;
        setFormFields({
          name: d.name || '',
          title: d.title || '',
          subtitle: d.subtitle || '',
          missionStatement: d.missionStatement || '',
          fullDescription: d.fullDescription || '',
          imageUrl: d.imageUrl || '',
          resumeUrl: d.resumeUrl || '',
          stats: d.stats || [],
          highlights: d.highlights || [],
          lifestyleText: d.lifestyleText || '',
          dailyLifeActivities: d.dailyLifeActivities || [],
          lifestyleImages: d.lifestyleImages || [],
          backgroundColor: d.backgroundColor || '',
          textColor: d.textColor || '',
          accentColor: d.accentColor || '',
          // New Professional Fields
          professionalSummary: d.professionalSummary || '',
          whoIAm: d.whoIAm || '',
          philosophy: d.philosophy || '',
          coreValues: d.coreValues || [],
          currentFocus: d.currentFocus || [],
          email: d.email || '',
          location: d.location || ''
        });
      }
    } catch (error) {
      triggerToast('Failed to load About data', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSaving(true);
      const res = await API.put('/about', formFields);
      if (res.data && res.data.success) {
        triggerToast('About section updated successfully!');
      } else {
        triggerToast('Failed to update config', 'error');
      }
    } catch (error: any) {
      triggerToast(error.response?.data?.message || 'Update failed', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const addStat = () => {
    setFormFields({
      ...formFields,
      stats: [...formFields.stats, { label: '', value: '', icon: 'Briefcase', description: '', colorClass: '' }]
    });
  };
  const updateStat = (index: number, key: string, value: string) => {
    const updated = [...formFields.stats];
    updated[index] = { ...updated[index], [key]: value };
    setFormFields({ ...formFields, stats: updated });
  };
  const removeStat = (index: number) => {
    const updated = [...formFields.stats];
    updated.splice(index, 1);
    setFormFields({ ...formFields, stats: updated });
  };

  const addHighlight = () => {
    setFormFields({ ...formFields, highlights: [...formFields.highlights, ''] });
  };
  const updateHighlight = (index: number, value: string) => {
    const updated = [...formFields.highlights];
    updated[index] = value;
    setFormFields({ ...formFields, highlights: updated });
  };
  const removeHighlight = (index: number) => {
    const updated = [...formFields.highlights];
    updated.splice(index, 1);
    setFormFields({ ...formFields, highlights: updated });
  };

  const addCoreValue = () => {
    setFormFields({ ...formFields, coreValues: [...formFields.coreValues, ''] });
  };
  const updateCoreValue = (index: number, value: string) => {
    const updated = [...formFields.coreValues];
    updated[index] = value;
    setFormFields({ ...formFields, coreValues: updated });
  };
  const removeCoreValue = (index: number) => {
    const updated = [...formFields.coreValues];
    updated.splice(index, 1);
    setFormFields({ ...formFields, coreValues: updated });
  };

  const addCurrentFocus = () => {
    setFormFields({ ...formFields, currentFocus: [...formFields.currentFocus, ''] });
  };
  const updateCurrentFocus = (index: number, value: string) => {
    const updated = [...formFields.currentFocus];
    updated[index] = value;
    setFormFields({ ...formFields, currentFocus: updated });
  };
  const removeCurrentFocus = (index: number) => {
    const updated = [...formFields.currentFocus];
    updated.splice(index, 1);
    setFormFields({ ...formFields, currentFocus: updated });
  };

  const addActivity = () => {
    setFormFields({ ...formFields, dailyLifeActivities: [...formFields.dailyLifeActivities, ''] });
  };
  const updateActivity = (index: number, value: string) => {
    const updated = [...formFields.dailyLifeActivities];
    updated[index] = value;
    setFormFields({ ...formFields, dailyLifeActivities: updated });
  };
  const removeActivity = (index: number) => {
    const updated = [...formFields.dailyLifeActivities];
    updated.splice(index, 1);
    setFormFields({ ...formFields, dailyLifeActivities: updated });
  };

  const addLifestyleImage = () => {
    setFormFields({ ...formFields, lifestyleImages: [...formFields.lifestyleImages, { url: '', publicId: '' }] });
  };
  const updateLifestyleImage = (index: number, value: string) => {
    const updated = [...formFields.lifestyleImages];
    updated[index].url = value;
    setFormFields({ ...formFields, lifestyleImages: updated });
  };
  const removeLifestyleImage = (index: number) => {
    const updated = [...formFields.lifestyleImages];
    updated.splice(index, 1);
    setFormFields({ ...formFields, lifestyleImages: updated });
  };

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="h-8 w-8 text-indigo-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8 relative">
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed top-4 right-4 z-[60] p-4 rounded-xl border flex items-center space-x-3 shadow-xl backdrop-blur-md ${
              toastMsg.type === 'success'
                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
            }`}
          >
            {toastMsg.type === 'success' ? <CheckCircle2 className="h-5 w-5" /> : <AlertCircle className="h-5 w-5" />}
            <span className="text-xs font-semibold">{toastMsg.text}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl">
            <User className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight">
              About & Lifestyle
            </h1>
            <p className="text-slate-400 text-xs font-light">
              Control your bio, daily life activities, and lifestyle photos all in one place.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-slate-950 border border-white/5 rounded-2xl p-6 md:p-8">
        <form onSubmit={handleSave} className="space-y-8">
          
          {/* General Information */}
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-white border-b border-white/5 pb-2">Core Profile</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-slate-300 text-sm font-bold">Your Name</label>
                <input
                  type="text"
                  value={formFields.name}
                  onChange={(e) => setFormFields({ ...formFields, name: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-900 border border-white/5 focus:border-indigo-500/50 rounded-xl text-sm text-slate-300 focus:outline-none"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-slate-300 text-sm font-bold">Section Title</label>
                <input
                  type="text"
                  value={formFields.title}
                  onChange={(e) => setFormFields({ ...formFields, title: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-900 border border-white/5 focus:border-indigo-500/50 rounded-xl text-sm text-slate-300 focus:outline-none"
                  placeholder="My Journey"
                />
              </div>
              <div className="space-y-2">
                <label className="text-slate-300 text-sm font-bold">Subtitle</label>
                <input
                  type="text"
                  value={formFields.subtitle}
                  onChange={(e) => setFormFields({ ...formFields, subtitle: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-900 border border-white/5 focus:border-indigo-500/50 rounded-xl text-sm text-slate-300 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-slate-300 text-sm font-bold">Profile Image URL</label>
                <input
                  type="text"
                  value={formFields.imageUrl}
                  onChange={(e) => setFormFields({ ...formFields, imageUrl: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-900 border border-white/5 focus:border-indigo-500/50 rounded-xl text-sm text-slate-300 focus:outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-slate-300 text-sm font-bold">Resume URL (Optional)</label>
                <input
                  type="text"
                  value={formFields.resumeUrl}
                  onChange={(e) => setFormFields({ ...formFields, resumeUrl: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-900 border border-white/5 focus:border-indigo-500/50 rounded-xl text-sm text-slate-300 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-slate-300 text-sm font-bold">Mission Statement (Short Bio)</label>
              <textarea
                rows={3}
                value={formFields.missionStatement}
                onChange={(e) => setFormFields({ ...formFields, missionStatement: e.target.value })}
                className="w-full px-4 py-3 bg-slate-900 border border-white/5 focus:border-indigo-500/50 rounded-xl text-sm text-slate-300 focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-slate-300 text-sm font-bold">Full Description (The Story)</label>
              <textarea
                rows={6}
                value={formFields.fullDescription}
                onChange={(e) => setFormFields({ ...formFields, fullDescription: e.target.value })}
                className="w-full px-4 py-3 bg-slate-900 border border-white/5 focus:border-indigo-500/50 rounded-xl text-sm text-slate-300 focus:outline-none"
              />
            </div>
          </div>

          {/* Lifestyle & Daily Life */}
          <div className="space-y-6 pt-6 border-t border-white/5">
            <h2 className="text-lg font-bold text-emerald-400 pb-2 flex items-center space-x-2">
              <Compass className="w-5 h-5" />
              <span>Lifestyle & Daily Life</span>
            </h2>
            
            <div className="space-y-2">
              <label className="text-slate-300 text-sm font-bold">Lifestyle Text</label>
              <textarea
                rows={4}
                value={formFields.lifestyleText}
                onChange={(e) => setFormFields({ ...formFields, lifestyleText: e.target.value })}
                className="w-full px-4 py-3 bg-slate-900 border border-emerald-500/20 focus:border-emerald-500/50 rounded-xl text-sm text-slate-300 focus:outline-none"
                placeholder="What do you do outside of work?"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Daily Activities */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <h3 className="text-sm font-bold text-white">Daily Activities / Hobbies</h3>
                  <button type="button" onClick={addActivity} className="text-emerald-400 hover:text-emerald-300 flex items-center space-x-1 text-xs font-bold">
                    <Plus className="h-4 w-4" /> <span>Add Activity</span>
                  </button>
                </div>
                {formFields.dailyLifeActivities.map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => updateActivity(index, e.target.value)}
                      className="flex-1 px-4 py-3 bg-slate-900 border border-emerald-500/20 focus:border-emerald-500/50 rounded-xl text-sm text-slate-300 focus:outline-none"
                      placeholder="e.g., Photography, Hiking..."
                    />
                    <button type="button" onClick={() => removeActivity(index)} className="p-3 text-rose-500 hover:bg-rose-500/10 rounded-xl transition">
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Lifestyle Images */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <h3 className="text-sm font-bold text-white">Lifestyle Photos</h3>
                  <button type="button" onClick={addLifestyleImage} className="text-emerald-400 hover:text-emerald-300 flex items-center space-x-1 text-xs font-bold">
                    <Camera className="h-4 w-4" /> <span>Add Photo</span>
                  </button>
                </div>
                {formFields.lifestyleImages.map((img, index) => (
                  <div key={index} className="flex gap-4 items-center">
                    <input
                      type="text"
                      value={img.url}
                      onChange={(e) => updateLifestyleImage(index, e.target.value)}
                      className="flex-1 px-4 py-3 bg-slate-900 border border-emerald-500/20 focus:border-emerald-500/50 rounded-xl text-sm text-slate-300 focus:outline-none"
                      placeholder="Image URL"
                    />
                    {img.url && <img src={img.url} className="w-12 h-12 rounded-lg object-cover border border-white/10" />}
                    <button type="button" onClick={() => removeLifestyleImage(index)} className="p-3 text-rose-500 hover:bg-rose-500/10 rounded-xl transition">
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="space-y-4 pt-6 border-t border-white/5">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <h2 className="text-lg font-bold text-white">Stats / Experience Counters</h2>
              <button type="button" onClick={addStat} className="text-indigo-400 hover:text-indigo-300 flex items-center space-x-1 text-xs font-bold">
                <Plus className="h-4 w-4" /> <span>Add Stat</span>
              </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {formFields.stats.map((stat, index) => (
                <div key={index} className="p-4 bg-slate-900 border border-white/5 rounded-xl space-y-4 relative">
                  <button type="button" onClick={() => removeStat(index)} className="absolute top-4 right-4 text-rose-500 hover:text-rose-400">
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-slate-400 font-bold block mb-1">Label</label>
                      <input type="text" value={stat.label} onChange={(e) => updateStat(index, 'label', e.target.value)} className="w-full px-3 py-2 bg-slate-950 border border-white/5 rounded-lg text-sm text-slate-300" placeholder="Years Experience" />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 font-bold block mb-1">Value</label>
                      <input type="text" value={stat.value} onChange={(e) => updateStat(index, 'value', e.target.value)} className="w-full px-3 py-2 bg-slate-950 border border-white/5 rounded-lg text-sm text-slate-300" placeholder="8+" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 font-bold block mb-1">Description</label>
                    <input type="text" value={stat.description} onChange={(e) => updateStat(index, 'description', e.target.value)} className="w-full px-3 py-2 bg-slate-950 border border-white/5 rounded-lg text-sm text-slate-300" placeholder="Building apps..." />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-slate-400 font-bold block mb-1">Icon Name</label>
                      <input type="text" value={stat.icon} onChange={(e) => updateStat(index, 'icon', e.target.value)} className="w-full px-3 py-2 bg-slate-950 border border-white/5 rounded-lg text-sm text-slate-300" placeholder="Briefcase" />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 font-bold block mb-1">Color Class</label>
                      <input type="text" value={stat.colorClass} onChange={(e) => updateStat(index, 'colorClass', e.target.value)} className="w-full px-3 py-2 bg-slate-950 border border-white/5 rounded-lg text-sm text-slate-300" placeholder="text-blue-600 bg-blue-50" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 flex justify-end">
            <button
              type="submit"
              disabled={isSaving}
              className="flex items-center space-x-2 px-6 py-3 rounded-xl font-bold bg-indigo-600 hover:bg-indigo-500 text-white text-sm transition-all disabled:opacity-50"
            >
              {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              <span>{isSaving ? 'Saving...' : 'Save Configuration'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
