"use client";

import React, { useState, useEffect } from 'react';
import { X, Send, ChevronDown, Save, Check } from 'lucide-react';
import Image from 'next/image';

interface LodgeComplaintProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: (data: { title: string, category: string, body: string, isDraft: boolean }) => void;
  initialData?: any; 
  isReadOnly?: boolean; 
}

// Synchronized Category List
const CATEGORIES = [
  'Registry',
  'Academic & Exams',
  'Hostel & Welfare',
  'Bursary & Finance',
  'Library Services',
  'ICT & Portal',
  'Medical/Health',
  'Security & Sports'
];

export default function LodgeComplaint({ isOpen, onClose, onSubmit, initialData, isReadOnly = false }: LodgeComplaintProps) {
  const [category, setCategory] = useState('Academic & Exams');
  const [isSelectOpen, setIsSelectOpen] = useState(false);
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');

  useEffect(() => {
    if (initialData) {
      setCategory(initialData.category || 'Academic & Exams');
      setSubject(initialData.title || '');
      setBody(initialData.body || '');
    } else {
      setCategory('Academic & Exams');
      setSubject('');
      setBody('');
    }
  }, [initialData, isOpen]);

  const isValid = subject.trim().length > 0 && body.trim().length > 0;

  if (!isOpen) return null;

  const handleAction = (isDraft: boolean) => {
    if (onSubmit && isValid) {
      onSubmit({ title: subject, category, body, isDraft });
    }
  };

  // Maps the category to the official recipient title for the letterhead
  const getRecipient = (cat: string) => {
    switch (cat) {
      case 'Registry': return { title: "The Registrar", name: "University Registry" };
      case 'Academic & Exams': return { title: "The Dean / HOD", name: "Academic Affairs" };
      case 'Hostel & Welfare': return { title: "The Hostel Master", name: "Student Affairs" };
      case 'Bursary & Finance': return { title: "The Bursar", name: "Bursary Department" };
      case 'Library Services': return { title: "The University Librarian", name: "Library Services" };
      case 'ICT & Portal': return { title: "The ICT Director", name: "ICT Unit" };
      case 'Medical/Health': return { title: "The Medical Director", name: "University Clinic" };
      case 'Security & Sports': return { title: "The Chief Security Officer", name: "Security & Safety" };
      default: return { title: "The Registrar", name: "University Administration" };
    }
  };

  const recipient = getRecipient(category);
  const today = initialData?.date || new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-100 dark:bg-slate-950 w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 my-auto animate-in zoom-in duration-300 overflow-hidden">
        
        {/* Header / Category Selector */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="relative w-72">
            {!isReadOnly ? (
              <>
                <button 
                  onClick={() => setIsSelectOpen(!isSelectOpen)} 
                  className="w-full flex items-center justify-between bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all outline-none border border-transparent focus:border-indigo-500"
                >
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 bg-indigo-500 rounded-full"></span>
                    {category}
                  </span>
                  <ChevronDown size={18} className={`transition-transform duration-200 ${isSelectOpen ? 'rotate-180' : ''}`} />
                </button>

                {isSelectOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setIsSelectOpen(false)}></div>
                    <div className="absolute top-full left-0 mt-2 w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl z-20 py-2 overflow-hidden animate-in fade-in slide-in-from-top-2">
                      <div className="max-h-60 overflow-y-auto">
                        {CATEGORIES.map((cat) => (
                          <button 
                            key={cat} 
                            onClick={() => { setCategory(cat); setIsSelectOpen(false); }} 
                            className={`w-full text-left px-5 py-3 text-sm transition-colors flex items-center justify-between ${category === cat ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 font-bold' : 'hover:bg-slate-50 dark:hover:bg-slate-700/50 text-slate-600 dark:text-slate-400'}`}
                          >
                            {cat}
                            {category === cat && <Check size={14} />}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </>
            ) : (
              <div className="px-4 py-2 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-lg text-xs font-bold uppercase tracking-widest">
                Official {category} Letter
              </div>
            )}
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:bg-red-50 hover:text-red-500 rounded-xl transition-all"><X size={22} /></button>
        </div>

        {/* The Letter Body */}
        <div className="p-8 md:p-16 bg-white dark:bg-slate-900 m-4 md:m-8 shadow-sm border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 font-serif min-h-[650px] rounded-xl">
          <div className="flex items-center justify-center gap-6 border-b-2 border-red-600 pb-6 mb-8">
            <div className="relative h-16 w-16 shrink-0"><Image src="/logo.png" alt="MIU Logo" fill className="object-contain" priority /></div>
            <div className="text-center font-sans">
              <h2 className="text-xl font-bold uppercase tracking-widest text-red-700 dark:text-red-500 leading-tight">Mewar International University</h2>
              <p className="text-[9px] uppercase font-bold text-slate-500">Education for Knowledge, Peace and Prosperity</p>
            </div>
          </div>

          <div className="mb-6 font-sans text-sm space-y-0.5">
            <p className="font-bold uppercase">{recipient.title},</p>
            <p className="font-medium text-slate-600 dark:text-slate-400">{recipient.name},</p>
            <p className="text-slate-500">Mewar International University.</p>
          </div>

          <div className="text-right mb-8 font-sans text-xs font-bold text-slate-400 uppercase tracking-widest">{today}</div>

          <div className="mb-8 flex gap-2 items-baseline border-b border-dashed border-slate-300 dark:border-slate-700">
            <p className="font-bold uppercase text-xs shrink-0 text-slate-500">Subject:</p>
            <input 
              readOnly={isReadOnly}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="BRIEF SUBJECT OF COMPLAINT"
              className="w-full bg-transparent border-none outline-none font-bold uppercase py-1 text-sm tracking-wide placeholder:text-slate-300"
            />
          </div>

          <div className="mb-12 text-sm leading-relaxed font-sans min-h-[250px]">
            <textarea 
              readOnly={isReadOnly}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={10}
              placeholder="Dear Sir/Ma, I am writing to formally lodge a complaint regarding..."
              className="w-full bg-transparent border-none outline-none resize-none placeholder:text-slate-300"
            />
          </div>

          <div className="space-y-1 font-sans text-sm">
            <p>Yours faithfully,</p>
            <div className="h-12 border-b border-slate-200 w-44 mb-2"></div>
            <p className="font-bold text-slate-900 dark:text-white uppercase tracking-tighter text-base">Kachalla Al Ameen Mustapha</p>
            <p className="text-xs font-bold text-slate-500 tracking-widest uppercase">MIUSTD2022532</p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
          {!isReadOnly ? (
            <>
              <button onClick={() => handleAction(true)} className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-slate-600 hover:bg-slate-200 transition-all text-sm"><Save size={18} /> Save as Draft</button>
              <button 
                disabled={!isValid} 
                onClick={() => handleAction(false)} 
                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-red-500/20 transition-all text-sm"
              >
                <Send size={18} /> Send Letter
              </button>
            </>
          ) : (
            <button onClick={onClose} className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm">Close Document</button>
          )}
        </div>
      </div>
    </div>
  );
}