"use client";

import React from 'react';
import { Search, Mail, Phone, GraduationCap, MoreVertical } from 'lucide-react';

const STUDENTS = [
  { id: 'MIUSTD2022532', name: 'Kachalla Al Ameen Mustapha', dept: 'Software Engineering', level: '400L', cgpa: '4.82', status: 'Active' },
  { id: 'MIUSTD2022105', name: 'Aisha Yusuf', dept: 'Computer Science', level: '300L', cgpa: '3.75', status: 'Active' },
  { id: 'MIUSTD2022099', name: 'John Doe', dept: 'Cyber Security', level: '400L', cgpa: '2.40', status: 'Probation' },
  { id: 'MIUSTD2022044', name: 'Fatima Ahmed', dept: 'Information Tech', level: '200L', cgpa: '4.10', status: 'Active' },
];

export default function StudentDirectory() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Student Directory</h2>
          <p className="text-sm text-slate-500">Centralized database of all registered students.</p>
        </div>
        <div className="flex gap-2">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input type="text" placeholder="Search by ID or Name..." className="pl-9 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:ring-2 ring-indigo-500 outline-none w-64 shadow-sm" />
            </div>
            <button className="bg-slate-900 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg hover:bg-black transition-all flex items-center gap-2">
                <GraduationCap size={18} /> Export List
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {STUDENTS.map((student) => (
          <div key={student.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center font-bold text-slate-600 dark:text-slate-400">
                {student.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">{student.name}</h4>
                <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
                  <span>{student.id}</span>
                  <span className="h-1 w-1 bg-slate-300 rounded-full"></span>
                  <span className="text-indigo-500">{student.dept}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-8 mt-4 md:mt-0">
                <div className="text-center">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Level</p>
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{student.level}</p>
                </div>
                <div className="text-center">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">CGPA</p>
                    <p className="text-sm font-bold text-indigo-600">{student.cgpa}</p>
                </div>
                <div className="text-center px-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${student.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                        {student.status}
                    </span>
                </div>
                <div className="flex gap-2">
                    <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition"><Mail size={18} /></button>
                    <button className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg transition"><MoreVertical size={18} /></button>
                </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}