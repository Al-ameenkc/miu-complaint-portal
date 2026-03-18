"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Lock, 
  Mail, 
  ShieldCheck, 
  ChevronRight, 
  Eye, 
  EyeOff, 
  ChevronDown,
  Check,
  AlertCircle,
  Loader2 
} from 'lucide-react';
import Image from 'next/image';
import { supabase } from '@/utils/supabase';

// Synchronized with Master Control Departments
const ADMIN_ROLES = [
  "Academic & Exams",
  "Bursary / Finance",
  "Registry",
  "Student Affairs",
  "Information Technology (ICT)",
  "Library Services",
  "Security & Logistics",
  "Health Services",
  "Physical Planning",
  "Vice Chancellor Office"
];

export default function AdminLogin() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  // State for form fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Registry'); // Default selection
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Query the admins table
      const { data: admin, error: authError } = await supabase
        .from('admins')
        .select('*')
        .eq('email', email)
        .eq('password', password)
        .eq('role', role)
        .single();

      if (authError || !admin) {
        throw new Error('Invalid credentials or unauthorized department role.');
      }

      // Store session
      localStorage.setItem('admin_session', JSON.stringify({
        id: admin.id,
        role: admin.role,
        name: admin.full_name
      }));

      router.push('/admin/dashboard');
      
    } catch (err: any) {
      setIsLoading(false);
      setError(err.message || 'Authentication failed.');
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-white dark:bg-slate-950 font-sans">
      
      {/* Left Side: Branding */}
      <div className="hidden md:flex w-1/2 bg-slate-900 relative items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-indigo-600/10 z-10"></div>
        <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl"></div>
        
        <div className="relative z-20 p-12 text-center">
          <div className="bg-white p-6 rounded-3xl inline-block mb-8 shadow-2xl">
            <Image src="/logo.png" alt="MIU Logo" width={100} height={100} priority />
          </div>
          <h1 className="text-4xl font-bold text-white uppercase tracking-tighter">
            Administrative <span className="text-indigo-400">Portal</span>
          </h1>
          <p className="text-slate-400 mt-4 max-w-md mx-auto leading-relaxed italic">
            "Education for Knowledge, Peace and Prosperity"
          </p>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 md:p-16">
        <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-right-4 duration-700">
          
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white uppercase tracking-tighter">Staff Access</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2">Select your unit and enter credentials to continue.</p>
          </div>

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-4 rounded-xl flex items-center gap-3 text-red-600 dark:text-red-400 text-sm animate-shake">
              <AlertCircle size={18} />
              <p className="font-medium">{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            {/* SYNCED DROPDOWN */}
            <div className="space-y-2 relative">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 flex items-center gap-2">
                <ShieldCheck size={14} /> Assigned Unit
              </label>
              
              <button 
                type="button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full flex items-center justify-between bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-4 text-slate-700 dark:text-slate-200 focus:ring-2 ring-indigo-500 transition-all outline-none"
              >
                <span className="font-bold tracking-wide truncate pr-4">{role}</span>
                <ChevronDown size={20} className={`text-slate-400 shrink-0 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-[55]" onClick={() => setIsDropdownOpen(false)}></div>
                  <div className="absolute top-full left-0 w-full mt-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl z-[60] py-2 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="max-h-64 overflow-y-auto">
                      {ADMIN_ROLES.map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => { setRole(r); setIsDropdownOpen(false); }}
                          className={`w-full flex items-center justify-between px-5 py-3.5 text-sm transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50 ${role === r ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50/30 dark:bg-indigo-900/10 font-bold' : 'text-slate-600 dark:text-slate-400'}`}
                        >
                          {r}
                          {role === r && <Check size={16} />}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 flex items-center gap-2">
                <Mail size={14} /> Staff Email
              </label>
              <div className="relative group">
                <input 
                  required 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@miu.edu.ng" 
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-4 pl-11 text-slate-700 dark:text-slate-200 focus:ring-2 ring-indigo-500 outline-none transition-all" 
                />
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500" size={18} />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 flex items-center gap-2">
                <Lock size={14} /> Security Password
              </label>
              <div className="relative group">
                <input 
                  required 
                  type={showPassword ? 'text' : 'password'} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-4 pl-11 pr-11 text-slate-700 dark:text-slate-200 focus:ring-2 ring-indigo-500 outline-none transition-all" 
                />
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500" size={18} />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button 
              disabled={isLoading} 
              type="submit" 
              className="w-full bg-slate-900 dark:bg-indigo-600 hover:bg-black dark:hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-xl transition-all flex items-center justify-center gap-2 group disabled:opacity-70"
            >
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <>
                  Authenticate & Enter
                  <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>
          
          <p className="text-[10px] text-center text-slate-400 uppercase tracking-widest font-bold">
            Official MIU Administrative Access
          </p>
        </div>
      </div>
    </div>
  );
}