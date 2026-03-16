"use client";

import React, { useState } from 'react';
import { UserPlus, ShieldPlus, ChevronDown, Check } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';

const LEVELS = ["100L", "200L", "300L", "400L", "500L", "600L", "Spillover"];
const DEPARTMENTS = [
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

export default function MasterControl() {
  const [userType, setUserType] = useState<'student' | 'admin'>('student');
  const [isLevelOpen, setIsLevelOpen] = useState(false);
  const [isDeptOpen, setIsDeptOpen] = useState(false);
  
  const [studentData, setStudentData] = useState({
    name: '', matric: '', dept: '', level: '100L', email: '', dob: ''
  });

  const [adminData, setAdminData] = useState({
    email: '', password: '', department: ''
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300 font-sans">
      <div className="max-w-4xl mx-auto p-12">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">System Registry</h1>
            <p className="text-sm text-slate-500">Create new student and admin credentials</p>
          </div>
          <ThemeToggle />
        </div>

        <div className="flex bg-slate-200 dark:bg-slate-800 p-1.5 rounded-2xl w-fit mb-8">
          <button 
            onClick={() => setUserType('student')}
            className={`px-8 py-2.5 rounded-xl text-xs font-bold uppercase transition-all ${userType === 'student' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Student Account
          </button>
          <button 
            onClick={() => setUserType('admin')}
            className={`px-8 py-2.5 rounded-xl text-xs font-bold uppercase transition-all ${userType === 'admin' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Admin Account
          </button>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-sm p-10 min-h-[500px]">
          {userType === 'student' ? (
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2 flex items-center gap-3 text-indigo-600 dark:text-indigo-400 mb-2">
                <UserPlus size={20} /> 
                <span className="text-sm font-bold uppercase tracking-widest">New Student Registration</span>
              </div>
              
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                <input type="text" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-xl text-sm outline-none focus:ring-2 ring-indigo-500 transition-all" placeholder="Enter full name" />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Matric Number</label>
                <input type="text" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-xl text-sm outline-none focus:ring-2 ring-indigo-500 transition-all" placeholder="MIU/CSC/22/0000" />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Department</label>
                <input type="text" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-xl text-sm outline-none focus:ring-2 ring-indigo-500 transition-all" placeholder="e.g. Computer Science" />
              </div>

              {/* Custom Level Dropdown */}
              <div className="space-y-1 relative">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Level</label>
                <button 
                  type="button"
                  onClick={() => setIsLevelOpen(!isLevelOpen)}
                  className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-xl text-sm flex items-center justify-between hover:border-indigo-500/50 transition-all"
                >
                  <span className="font-semibold">{studentData.level}</span>
                  <ChevronDown size={16} className={`transition-transform duration-300 ${isLevelOpen ? 'rotate-180' : ''}`} />
                </button>
                {isLevelOpen && (
                  <div className="absolute z-50 w-full mt-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                    {LEVELS.map((lvl) => (
                      <button 
                        key={lvl}
                        type="button"
                        onClick={() => { setStudentData({...studentData, level: lvl}); setIsLevelOpen(false); }}
                        className="w-full px-5 py-3 text-left text-sm hover:bg-indigo-50 dark:hover:bg-indigo-500/10 flex items-center justify-between transition-colors"
                      >
                        {lvl}
                        {studentData.level === lvl && <Check size={14} className="text-indigo-600" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Official Email</label>
                <input type="email" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-xl text-sm outline-none focus:ring-2 ring-indigo-500 transition-all" placeholder="student@miu.edu.ng" />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Date of Birth</label>
                <input type="date" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-xl text-sm outline-none focus:ring-2 ring-indigo-500 transition-all font-semibold" />
              </div>

              <button className="md:col-span-2 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-2xl transition-all uppercase text-xs tracking-widest mt-4">
                Register Student
              </button>
            </form>
          ) : (
            <form className="space-y-6">
              <div className="flex items-center gap-3 text-emerald-600 dark:text-emerald-400 mb-2">
                <ShieldPlus size={20} /> 
                <span className="text-sm font-bold uppercase tracking-widest">Admin Authorization</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Staff Email</label>
                  <input type="email" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-xl text-sm outline-none focus:ring-2 ring-emerald-500 transition-all" placeholder="admin@miu.edu.ng" />
                </div>

                {/* Custom Department Dropdown */}
                <div className="space-y-1 relative">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Oversight Department</label>
                  <button 
                    type="button"
                    onClick={() => setIsDeptOpen(!isDeptOpen)}
                    className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-xl text-sm flex items-center justify-between hover:border-emerald-500/50 transition-all"
                  >
                    <span className="font-semibold truncate">{adminData.department || "Select Department"}</span>
                    <ChevronDown size={16} className={`transition-transform duration-300 ${isDeptOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isDeptOpen && (
                    <div className="absolute z-50 w-full mt-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl overflow-y-auto max-h-60 animate-in fade-in zoom-in-95 duration-200">
                      {DEPARTMENTS.map((dept) => (
                        <button 
                          key={dept}
                          type="button"
                          onClick={() => { setAdminData({...adminData, department: dept}); setIsDeptOpen(false); }}
                          className="w-full px-5 py-3 text-left text-sm hover:bg-emerald-50 dark:hover:bg-emerald-500/10 flex items-center justify-between transition-colors"
                        >
                          {dept}
                          {adminData.department === dept && <Check size={14} className="text-emerald-600" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="md:col-span-2 space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Password</label>
                  <input type="password" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-xl text-sm outline-none focus:ring-2 ring-emerald-500 transition-all font-semibold" />
                </div>
              </div>

              <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-2xl transition-all uppercase text-xs tracking-widest mt-4">
                Authorize Admin
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}