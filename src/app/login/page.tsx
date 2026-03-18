"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  User, 
  Calendar, 
  ArrowRight, 
  Loader2, 
  AlertCircle,
  ShieldCheck
} from 'lucide-react';
import Image from 'next/image';
import { supabase } from '@/utils/supabase';

export default function StudentLogin() {
  const router = useRouter();
  const [matric, setMatric] = useState('');
  const [dob, setDob] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [mounted, setMounted] = useState(false);

  // Fix for Hydration Error
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const { data, error: authError } = await supabase
        .from('students')
        .select('*')
        .eq('matric_no', matric.toUpperCase().trim())
        .eq('dob', dob)
        .single();

      if (authError || !data) {
        throw new Error('Invalid Matric Number or Date of Birth.');
      }

      // Store student session separately from admin
      localStorage.setItem('student_session', JSON.stringify({
        id: data.id,
        name: data.full_name,
        matric: data.matric_no,
        role: 'student'
      }));

      // REDIRECT TO STUDENT DASHBOARD (Not Admin)
      router.push('/dashboard');
      
    } catch (err: any) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col items-center justify-center p-6 font-sans">
      <div className="w-full max-w-md space-y-8">
        
        <div className="text-center space-y-4">
          <div className="inline-block p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-[2rem] shadow-sm">
             <Image src="/logo.png" alt="Logo" width={80} height={80} priority />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Student Portal</h1>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1 italic">Mewar International University</p>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 p-4 rounded-2xl flex items-center gap-3 text-red-600 animate-shake">
            <AlertCircle size={18} />
            <p className="text-xs font-bold uppercase tracking-tight">{error}</p>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Matriculation Number</label>
            <div className="relative group">
              <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
              <input 
                required
                type="text"
                suppressHydrationWarning
                value={matric}
                onChange={(e) => setMatric(e.target.value)}
                placeholder="MIUSTD2022..."
                className="w-full pl-14 pr-6 py-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm font-bold outline-none focus:ring-2 ring-indigo-500 transition-all uppercase"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Date of Birth</label>
            <div className="relative group">
              <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
              <input 
                required
                type="date"
                suppressHydrationWarning
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full pl-14 pr-6 py-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm font-bold outline-none focus:ring-2 ring-indigo-500 transition-all"
              />
            </div>
          </div>

          <button 
            disabled={isLoading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black uppercase tracking-widest py-5 rounded-2xl shadow-xl shadow-indigo-500/20 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {isLoading ? <Loader2 className="animate-spin" /> : <>Access Dashboard <ArrowRight size={18} /></>}
          </button>
        </form>

        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 text-center">
          <button 
            onClick={() => router.push('/admin/login')}
            className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-indigo-600 transition-colors flex items-center justify-center gap-2 mx-auto"
          >
            <ShieldCheck size={14} /> Staff Authorization
          </button>
        </div>
      </div>
    </div>
  );
}