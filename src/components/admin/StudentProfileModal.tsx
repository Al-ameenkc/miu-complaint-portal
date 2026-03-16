"use client";

import React from 'react';
import { X, Mail, Building2, GraduationCap, Calendar } from 'lucide-react';

interface StudentProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: {
    name: string;
    id: string;
    dept: string;
    email: string;
    level: string;
    dob: string;
  } | null;
}

export default function StudentProfileModal({ isOpen, onClose, student }: StudentProfileModalProps) {
  if (!isOpen || !student) return null;

  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        
        {/* Header with Close */}
        <div className="relative h-32 bg-indigo-600 flex items-center justify-center">
          <button 
            onClick={onClose} 
            className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all"
          >
            <X size={20} />
          </button>
          <div className="absolute -bottom-10 h-24 w-24 bg-white dark:bg-slate-900 rounded-[2rem] p-1 shadow-xl">
             <div className="h-full w-full bg-slate-100 dark:bg-slate-800 rounded-[1.8rem] flex items-center justify-center text-indigo-600 text-3xl font-bold">
               {student.name.split(' ').map(n => n[0]).join('')}
             </div>
          </div>
        </div>

        <div className="pt-14 pb-10 px-8 flex flex-col items-center">
          <div className="text-center mb-8">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">{student.name}</h3>
            <p className="text-[11px] font-mono font-bold text-indigo-500 uppercase tracking-widest mt-1">
              {student.id}
            </p>
          </div>

          <div className="w-full space-y-3">
            <ProfileDetail icon={<Building2 size={16}/>} label="Department" value={student.dept} />
            <ProfileDetail icon={<GraduationCap size={16}/>} label="Academic Level" value={student.level} />
            <ProfileDetail icon={<Mail size={16}/>} label="Official Email" value={student.email} />
            <ProfileDetail icon={<Calendar size={16}/>} label="Date of Birth" value={student.dob} />
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 w-full text-center">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Verified Student Identity</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProfileDetail({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800/50 transition-colors">
      <div className="text-slate-400 shrink-0">{icon}</div>
      <div className="overflow-hidden">
        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">{label}</p>
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">{value}</p>
      </div>
    </div>
  );
}