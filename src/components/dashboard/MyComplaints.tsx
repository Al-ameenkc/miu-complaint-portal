"use client";

import React, { useState } from 'react';
import { 
  FileText, Search, Filter, ChevronRight, ChevronDown, Check
} from 'lucide-react';

const CATEGORIES = [
  'All Departments',
  'Registry',
  'Academic & Exams',
  'Hostel & Welfare',
  'Bursary & Finance',
  'Library Services',
  'ICT & Portal',
  'Medical/Health',
  'Security & Sports'
];

interface Complaint {
  id: string;
  title: string;
  category: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'RESOLVED' | 'DRAFT';
  date: string;
  body: string;
}

interface MyComplaintsProps {
  complaints: Complaint[];
  onView: (complaint: Complaint) => void;
}

export default function MyComplaints({ complaints, onView }: MyComplaintsProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedCat, setSelectedCat] = useState('All Departments');

  // Filter logic
  const filteredComplaints = complaints.filter(c => 
    selectedCat === 'All Departments' ? true : c.category === selectedCat
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">My Complaints</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Track and manage your sent letters.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 relative">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search letters..." 
            className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 ring-indigo-500 outline-none transition-all"
          />
        </div>

        {/* CUSTOM CATEGORY FILTER */}
        <div className="relative">
          <button 
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-5 py-3 rounded-xl font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all min-w-[180px] justify-between"
          >
            <div className="flex items-center gap-2">
              <Filter size={18} />
              <span>{selectedCat}</span>
            </div>
            <ChevronDown size={16} className={`transition-transform ${isFilterOpen ? 'rotate-180' : ''}`} />
          </button>

          {isFilterOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setIsFilterOpen(false)}></div>
              <div className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl z-50 py-2 animate-in fade-in zoom-in-95 duration-200 overflow-hidden">
                <div className="max-h-60 overflow-y-auto px-1">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => { setSelectedCat(cat); setIsFilterOpen(false); }}
                      className={`w-full flex items-center justify-between px-4 py-2.5 text-sm rounded-lg transition-colors ${selectedCat === cat ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 font-bold' : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'}`}
                    >
                      {cat}
                      {selectedCat === cat && <Check size={14} />}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredComplaints.length > 0 ? (
          filteredComplaints.map((complaint) => (
            <div 
              key={complaint.id}
              onClick={() => onView(complaint)}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <div className={`h-12 w-12 shrink-0 rounded-xl flex items-center justify-center ${
                    complaint.status === 'RESOLVED' ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600' :
                    complaint.status === 'DRAFT' ? 'bg-slate-100 dark:bg-slate-800 text-slate-500' : 'bg-amber-50 dark:bg-amber-900/20 text-amber-600'
                  }`}>
                    <FileText size={24} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-slate-900 dark:text-white truncate group-hover:text-indigo-600 transition-colors">
                      {complaint.title}
                    </h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs font-bold text-indigo-500 uppercase tracking-tighter">{complaint.category}</span>
                      <span className="h-1 w-1 bg-slate-300 dark:bg-slate-700 rounded-full"></span>
                      <span className="text-xs text-slate-400">{complaint.date}</span>
                    </div>
                  </div>
                </div>
                <ChevronRight size={20} className="text-slate-300 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all" />
              </div>
            </div>
          ))
        ) : (
          <div className="py-20 text-center text-slate-400 italic">No letters found in this category.</div>
        )}
      </div>
    </div>
  );
}