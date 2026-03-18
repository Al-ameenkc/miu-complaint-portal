"use client";

import React, { useState, useEffect } from 'react';
import { User, Mail, BookOpen, Fingerprint, Calendar, Shield, Loader2 } from 'lucide-react';
import { supabase } from '@/utils/supabase';

export default function Profile() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      const sessionData = localStorage.getItem('student_session');
      
      if (!sessionData) {
        setLoading(false);
        return;
      }

      try {
        const parsedSession = JSON.parse(sessionData);
        const id = parsedSession.id;

        if (id) {
          const { data, error } = await supabase
            .from('students')
            .select('*')
            .eq('id', id)
            .single();
          
          if (!error) {
            setProfile(data);
          }
        }
      } catch (err) {
        console.error("Profile Fetch Error:", err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="animate-spin text-indigo-600" size={32} />
      </div>
    );
  }

  const info = [
    { label: 'Full Name', val: profile?.full_name, icon: <User size={18}/> },
    { label: 'Matric Number', val: profile?.matric_no, icon: <Fingerprint size={18}/> },
    { label: 'Email Address', val: profile?.email, icon: <Mail size={18}/> },
    { label: 'Department', val: profile?.department, icon: <BookOpen size={18}/> },
    { label: 'Level', val: profile?.level ? `${profile.level} Level` : 'Not Set', icon: <Shield size={18}/> },
    { label: 'Date of Birth', val: profile?.dob, icon: <Calendar size={18}/> },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 pb-10">
      <div className="text-center space-y-4">
        <div className="h-24 w-24 bg-indigo-600 rounded-3xl mx-auto flex items-center justify-center text-white text-3xl font-bold shadow-xl shadow-indigo-500/20">
          {profile?.full_name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{profile?.full_name}</h2>
          <p className="text-slate-500 font-medium">{profile?.department || 'Student'}</p>
        </div>
      </div>

      <div className="grid gap-4">
        {info.map((item, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-4 transition-all hover:border-indigo-500/30">
            <div className="h-10 w-10 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              {item.icon}
            </div>
            <div className="flex-1">
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{item.label}</p>
              <p className="font-semibold text-slate-800 dark:text-slate-200">{item.val || 'Not Set'}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}