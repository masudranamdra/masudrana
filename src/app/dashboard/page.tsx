'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import API from '../../lib/api';
import { DocumentAsset } from '../../types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { User, KeyRound, Download, FileText, CheckCircle, AlertCircle, Loader2, LogOut } from 'lucide-react';

const passwordSchema = z
  .object({
    currentPassword: z.string().min(5, { message: 'Current password is required.' }),
    newPassword: z.string().min(5, { message: 'New password must be at least 5 characters.' }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "New passwords don't match.",
    path: ['confirmPassword'],
  });

type PasswordFormValues = z.infer<typeof passwordSchema>;

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, loading, logout } = useAuth();
  const [documents, setDocuments] = useState<DocumentAsset[]>([]);
  const [docsLoading, setDocsLoading] = useState(true);
  const [passwordSuccess, setPasswordSuccess] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [passwordSubmitting, setPasswordSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { currentPassword: '', newPassword: '', confirmPassword: '' },
  });

  const fetchDocs = async () => {
    try {
      setDocsLoading(true);
      const res = await API.get('/documents');
      if (res.data && res.data.success) {
        setDocuments(res.data.data);
      }
    } catch (error) {
      console.error('Failed to load dashboard documents:', error);
    } finally {
      setDocsLoading(false);
    }
  };

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login');
    } else if (isAuthenticated) {
      fetchDocs();
    }
  }, [loading, isAuthenticated, router]);

  const onPasswordSubmit = async (values: PasswordFormValues) => {
    setPasswordSubmitting(true);
    setPasswordSuccess(null);
    setPasswordError(null);
    try {
      const res = await API.put('/auth/updatepassword', {
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
      });
      if (res.data && res.data.success) {
        setPasswordSuccess('Password updated successfully.');
        reset();
      } else {
        setPasswordError(res.data.message || 'Failed to update password.');
      }
    } catch (error: any) {
      setPasswordError(error.response?.data?.message || 'Incorrect current password or server failure.');
    } finally {
      setPasswordSubmitting(false);
    }
  };

  const handleDownload = (docId: string) => {
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
    window.open(`${apiBase}/documents/${docId}/download`, '_blank');
    setTimeout(() => fetchDocs(), 1500);
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <Loader2 className="h-8 w-8 text-indigo-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 w-full">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-8 mb-12">
          <div className="space-y-1">
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              Welcome back, <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">{user.username}</span>
            </h1>
            <p className="text-slate-400 text-sm font-light">
              Manage your credentials, change passwords, and access protected vaults.
            </p>
          </div>
          <button
            onClick={() => logout().then(() => router.push('/'))}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl font-semibold bg-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white border border-rose-500/10 hover:border-rose-500 transition-all duration-300"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Panel: Profile Detail Info */}
          <div className="lg:col-span-4 p-8 rounded-2xl bg-slate-950 border border-white/5 space-y-6">
            <div className="flex items-center space-x-4">
              {user.avatar ? (
                <img src={user.avatar} alt={user.username} className="w-16 h-16 rounded-full object-cover border border-white/10" />
              ) : (
                <div className="w-16 h-16 rounded-full bg-slate-900 flex items-center justify-center border border-white/10 text-indigo-400 font-bold text-xl">
                  {user.username.charAt(0).toUpperCase()}
                </div>
              )}
              <div>
                <h3 className="text-white font-bold text-lg">{user.username}</h3>
                <span className="px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-400 text-[10px] font-bold uppercase font-mono tracking-wider">
                  {user.role} profile
                </span>
              </div>
            </div>

            <div className="border-t border-white/5 pt-6 space-y-3.5 text-sm">
              <div>
                <span className="text-slate-500 text-xs font-mono block">Registered Email</span>
                <span className="text-slate-300">{user.email}</span>
              </div>
              <div>
                <span className="text-slate-500 text-xs font-mono block">Dashboard Access</span>
                <span className="text-slate-300">Enabled</span>
              </div>
            </div>
          </div>

          {/* Middle Panel: Documents Access list */}
          <div className="lg:col-span-5 p-8 rounded-2xl glass-panel border-white/5 space-y-6">
            <h3 className="text-white font-bold text-lg flex items-center space-x-2">
              <FileText className="h-5 w-5 text-indigo-400" />
              <span>Unlocked Vault Resources</span>
            </h3>

            {docsLoading ? (
              <div className="flex justify-center py-6">
                <Loader2 className="h-6 w-6 text-indigo-500 animate-spin" />
              </div>
            ) : documents.length === 0 ? (
              <p className="text-slate-500 text-xs font-light">No documents uploaded yet.</p>
            ) : (
              <div className="space-y-4">
                {documents.map((doc) => (
                  <div key={doc._id} className="p-4 rounded-xl bg-slate-950 border border-white/5 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <h4 className="text-white font-bold text-xs truncate">{doc.title}</h4>
                      <p className="text-slate-500 text-[10px] font-mono mt-0.5 uppercase">{doc.type} • {doc.downloadCount} downloads</p>
                    </div>
                    <button
                      onClick={() => handleDownload(doc._id)}
                      className="p-2 rounded-lg bg-indigo-600/15 text-indigo-400 hover:bg-indigo-600 hover:text-white border border-indigo-500/10 transition-colors shrink-0"
                    >
                      <Download className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Panel: Change Password */}
          <div className="lg:col-span-3 p-8 rounded-2xl bg-slate-950 border border-white/5">
            <form onSubmit={handleSubmit(onPasswordSubmit)} className="space-y-4">
              <h3 className="text-white font-bold text-base flex items-center space-x-2 pb-2 border-b border-white/5">
                <KeyRound className="h-4 w-4 text-indigo-400" />
                <span>Security Settings</span>
              </h3>

              {passwordSuccess && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 shrink-0" />
                  <span>{passwordSuccess}</span>
                </div>
              )}
              {passwordError && (
                <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-xl flex items-center space-x-2">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{passwordError}</span>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-slate-400 text-xs font-semibold">Current Password</label>
                <input
                  type="password"
                  {...register('currentPassword')}
                  className="w-full px-3 py-2 bg-slate-900 border border-white/5 rounded-xl text-xs text-slate-300 placeholder-slate-600 focus:outline-none focus:border-indigo-500/50"
                />
                {errors.currentPassword && (
                  <span className="text-rose-400 text-[9px] font-mono">{errors.currentPassword.message}</span>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-400 text-xs font-semibold">New Password</label>
                <input
                  type="password"
                  {...register('newPassword')}
                  className="w-full px-3 py-2 bg-slate-900 border border-white/5 rounded-xl text-xs text-slate-300 placeholder-slate-600 focus:outline-none focus:border-indigo-500/50"
                />
                {errors.newPassword && (
                  <span className="text-rose-400 text-[9px] font-mono">{errors.newPassword.message}</span>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-400 text-xs font-semibold">Confirm New Password</label>
                <input
                  type="password"
                  {...register('confirmPassword')}
                  className="w-full px-3 py-2 bg-slate-900 border border-white/5 rounded-xl text-xs text-slate-300 placeholder-slate-600 focus:outline-none focus:border-indigo-500/50"
                />
                {errors.confirmPassword && (
                  <span className="text-rose-400 text-[9px] font-mono">{errors.confirmPassword.message}</span>
                )}
              </div>

              <button
                type="submit"
                disabled={passwordSubmitting}
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-semibold rounded-xl text-xs transition-colors flex items-center justify-center space-x-1.5"
              >
                {passwordSubmitting ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                  <span>Update Password</span>
                )}
              </button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
