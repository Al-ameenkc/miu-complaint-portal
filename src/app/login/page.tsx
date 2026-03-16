"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User, Calendar, ArrowRight, ShieldCheck, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

export default function LoginPage() {
  const [matricNumber, setMatricNumber] = useState('');
  const [dob, setDob] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  
  const router = useRouter();
  const { theme, setTheme } = useTheme();

  // Prevent hydration mismatch
  useEffect(() => setMounted(true), []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const normalizedMatric = matricNumber.trim().toUpperCase();

    if (normalizedMatric === "MIUSTD2022532" && dob === "2005-07-15") {
      router.push('/dashboard');
    } else {
      alert("Invalid credentials.");
      setIsLoading(false);
    }
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-white dark:bg-slate-950 transition-colors duration-300">
      {/* Theme Toggle Button - Floating Top Right */}
      <div className="absolute top-4 right-4 z-50">
        <button 
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:ring-2 ring-indigo-500 transition-all"
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>

      {/* Left Side: Welcoming Message */}
      <div className="hidden md:flex md:w-1/2 bg-slate-900 p-12 flex-col justify-between text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <ShieldCheck className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-xl font-bold tracking-tight">MIU Support</h2>
          </div>
        </div>
        
        <div className="relative z-10 space-y-6">
          <h1 className="text-5xl font-extrabold leading-tight">
            Welcome to the <br /> 
            Complaint Portal.
          </h1>
          <p className="text-slate-400 text-lg max-w-md">
            The official automated platform for Mewar International University students to lodge academic and welfare concerns.
          </p>
        </div>

        <div className="relative z-10 text-sm text-slate-500">
          © 2026 Mewar International University
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-16 bg-slate-50 dark:bg-slate-950 md:bg-white">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Student Login</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">Enter your credentials to access the system</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Matric Number Field */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 block" htmlFor="matric">
                Matriculation Number
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition-colors">
                  <User className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400" />
                </div>
                <input
                  id="matric"
                  type="text"
                  required
                  className="block w-full pl-10 pr-3 py-3 border border-slate-200 dark:border-slate-800 rounded-xl leading-5 bg-slate-50 dark:bg-slate-900 text-black dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white dark:focus:bg-slate-800 transition"
                  placeholder="e.g. MIUSTD..."
                  value={matricNumber}
                  onChange={(e) => setMatricNumber(e.target.value)}
                />
              </div>
            </div>

            {/* Date of Birth Field */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 block" htmlFor="dob">
                Date of Birth
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition-colors">
                  <Calendar className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400" />
                </div>
                <input
                  id="dob"
                  type="date"
                  required
                  className="block w-full pl-10 pr-3 py-3 border border-slate-200 dark:border-slate-800 rounded-xl leading-5 bg-slate-50 dark:bg-slate-900 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white dark:focus:bg-slate-800 transition"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                />
              </div>
            </div>

            <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-900/30 p-4 rounded-lg">
              <p className="text-xs text-amber-700 dark:text-amber-400 leading-relaxed">
                <strong>Note:</strong> If you cannot login, please contact the IT Department to verify your registration details.
              </p>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-semibold text-white bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 transition disabled:opacity-50"
            >
              {isLoading ? "Authenticating..." : "Access Portal"}
              {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}