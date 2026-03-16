"use client";

import React, { useState } from 'react';
import { Camera, Mail, IdCard, GraduationCap, Building2 } from 'lucide-react';

export default function Profile() {
  const [profilePic, setProfilePic] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfilePic(URL.createObjectURL(file));
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="h-32 bg-indigo-600 dark:bg-indigo-900/50"></div>
        <div className="px-8 pb-8">
          <div className="relative -top-12 flex flex-col md:flex-row md:items-end gap-6">
            <div className="relative h-32 w-32 rounded-3xl bg-white dark:bg-slate-800 border-4 border-white dark:border-slate-900 shadow-xl overflow-hidden group">
              {profilePic ? (
                <img src={profilePic} alt="Profile" className="h-full w-full object-cover" />
              ) : (
                <div className="h-full w-full flex items-center justify-center text-4xl font-bold text-indigo-600">K</div>
              )}
              <label className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                <Camera className="text-white" size={24} />
                <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
              </label>
            </div>
            <div className="md:pb-4">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Kachalla Al Ameen Mustapha</h2>
              <p className="text-slate-500 dark:text-slate-400 font-medium tracking-wide">MIUSTD2022532</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            {[
              { label: 'Full Name', value: 'Kachalla Al Ameen Mustapha', icon: <IdCard size={18} /> },
              { label: 'Matriculation Number', value: 'MIUSTD2022532', icon: <IdCard size={18} /> },
              { label: 'University Email', value: 'mustapha.k@mewar.edu.ng', icon: <Mail size={18} /> },
              { label: 'Faculty', value: 'Faculty of Computing', icon: <Building2 size={18} /> },
              { label: 'Department', value: 'Software Engineering', icon: <GraduationCap size={18} /> },
              { label: 'Current Level', value: '400 Level', icon: <GraduationCap size={18} /> },
            ].map((field, i) => (
              <div key={i} className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-2">
                  {field.icon} {field.label}
                </label>
                <div className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-300 font-medium cursor-not-allowed">
                  {field.value}
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 p-4 bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30 rounded-xl">
            <p className="text-xs text-amber-700 dark:text-amber-400 leading-relaxed italic">
              * Official student records are managed by the University Registrar. Personal details cannot be updated via the student portal. Contact the Academic Division for corrections.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}