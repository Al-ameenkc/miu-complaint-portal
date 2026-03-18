"use client";

import React, { useState, useEffect } from 'react';
import { X, Send, ChevronDown, Save, Check, Loader2, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

interface LodgeComplaintProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { title: string, category: string, body: string, isDraft: boolean, status: string }) => void;
  initialData?: any; 
  isReadOnly?: boolean; 
}

const CATEGORIES = [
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

export default function LodgeComplaint({ isOpen, onClose, onSubmit, initialData, isReadOnly = false }: LodgeComplaintProps) {
  const [category, setCategory] = useState('Academic & Exams');
  const [isSelectOpen, setIsSelectOpen] = useState(false);
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ name: string; matric: string } | null>(null);

  // A document is truly "Locked" only if it's read-only AND it's not a draft
  const isDraft = initialData?.status?.toLowerCase() === 'draft';
  const isLocked = isReadOnly && !isDraft;

  useEffect(() => {
    const sessionData = localStorage.getItem('student_session');
    if (sessionData) {
      const parsed = JSON.parse(sessionData);
      setCurrentUser({
        name: parsed.full_name || parsed.name || 'Student Name',
        matric: parsed.matric_no || parsed.matric || 'MATRIC NO'
      });
    }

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

  const handleAction = async (saveAsDraft: boolean) => {
    if (saveAsDraft || isValid) {
      setIsSubmitting(true);
      const status = saveAsDraft ? 'DRAFT' : 'PENDING';
      
      await onSubmit({ 
        title: subject, 
        category, 
        body, 
        isDraft: saveAsDraft, 
        status 
      });
      
      setIsSubmitting(false);
    }
  };

  const getRecipient = (cat: string) => {
    switch (cat) {
      case 'Academic & Exams': return { title: "The Dean / HOD", name: "Academic Affairs" };
      case 'Bursary / Finance': return { title: "The Bursar", name: "Bursary Department" };
      case 'Registry': return { title: "The Registrar", name: "University Registry" };
      case 'Student Affairs': return { title: "The Dean of Student Affairs", name: "Student Affairs Division" };
      case 'Information Technology (ICT)': return { title: "The ICT Director", name: "ICT Unit" };
      case 'Library Services': return { title: "The University Librarian", name: "Library Services" };
      case 'Security & Logistics': return { title: "The Chief Security Officer", name: "Security & Safety Unit" };
      case 'Health Services': return { title: "The Medical Director", name: "University Health Centre" };
      case 'Physical Planning': return { title: "The Director of Physical Planning", name: "Works & Physical Planning" };
      case 'Vice Chancellor Office': return { title: "The Vice Chancellor", name: "Office of the Vice Chancellor" };
      default: return { title: "The Registrar", name: "University Administration" };
    }
  };

  const recipient = getRecipient(category);
  const today = initialData?.date || new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-2 md:p-4 bg-slate-900/60 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-100 dark:bg-slate-950 w-full max-w-4xl rounded-[2.5rem] md:rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 my-auto animate-in zoom-in duration-300 overflow-hidden flex flex-col max-h-[95vh]">
        
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-5 md:px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shrink-0">
          <div className="relative w-48 md:w-72">
            {!isLocked ? (
              <>
                <button 
                  type="button"
                  onClick={() => setIsSelectOpen(!isSelectOpen)} 
                  className="w-full flex items-center justify-between bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-3 md:px-4 py-2 rounded-xl text-xs md:text-sm font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all outline-none border border-transparent focus:border-indigo-500"
                >
                  <span className="flex items-center gap-2 truncate">
                    <span className="h-2 w-2 bg-indigo-500 rounded-full shrink-0"></span>
                    <span className="truncate">{category}</span>
                  </span>
                  <ChevronDown size={16} className={`transition-transform duration-200 shrink-0 ${isSelectOpen ? 'rotate-180' : ''}`} />
                </button>

                {isSelectOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setIsSelectOpen(false)}></div>
                    <div className="absolute top-full left-0 mt-2 w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl z-20 py-2 overflow-hidden animate-in fade-in slide-in-from-top-2">
                      <div className="max-h-60 overflow-y-auto">
                        {CATEGORIES.map((cat) => (
                          <button 
                            key={cat} 
                            type="button"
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
              <div className="px-3 py-1.5 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-lg text-[10px] font-bold uppercase tracking-widest truncate">
                Official {category} Letter
              </div>
            )}
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:bg-red-50 hover:text-red-500 rounded-xl transition-all"><X size={22} /></button>
        </div>

        {/* The Letterhead Document */}
        <div className="flex-1 overflow-y-auto bg-slate-100 dark:bg-slate-950 p-2 md:p-8">
          <div className="p-6 md:p-16 bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 font-serif min-h-full rounded-2xl md:rounded-xl">
            
            {/* MIU Header */}
            <div className="flex items-center justify-center gap-3 md:gap-6 border-b-2 border-red-600 pb-4 md:pb-6 mb-6 md:mb-8">
              <div className="relative h-10 w-10 md:h-16 md:w-16 shrink-0">
                <Image src="/logo.png" alt="MIU Logo" fill className="object-contain" priority />
              </div>
              <div className="text-center font-sans">
                <h2 className="text-sm md:text-xl font-bold uppercase tracking-widest text-red-700 dark:text-red-500 leading-tight">Mewar International University</h2>
                <p className="text-[7px] md:text-[9px] uppercase font-bold text-slate-500 tracking-wider">Education for Knowledge, Peace and Prosperity</p>
              </div>
            </div>

            {/* Letter Recipient Details */}
            <div className="mb-6 font-sans text-xs md:text-sm space-y-0.5">
              <p className="font-bold uppercase tracking-tight">{recipient.title},</p>
              <p className="font-medium text-slate-600 dark:text-slate-400 tracking-tight">{recipient.name},</p>
              <p className="text-slate-500 font-medium">Mewar International University.</p>
            </div>

            <div className="text-right mb-6 md:mb-8 font-sans text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">{today}</div>

            {/* Subject Line */}
            <div className="mb-6 md:mb-8 flex gap-2 items-baseline border-b border-dashed border-slate-300 dark:border-slate-700">
              <p className="font-bold uppercase text-[10px] md:text-xs shrink-0 text-slate-500">Subject:</p>
              <input 
                readOnly={isLocked}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="BRIEF SUBJECT OF COMPLAINT"
                className="w-full bg-transparent border-none outline-none font-bold uppercase py-1 text-xs md:text-sm tracking-wide placeholder:text-slate-300 dark:text-white"
              />
            </div>

            {/* Body Content */}
            <div className="mb-10 md:mb-12 text-xs md:text-sm leading-relaxed font-sans min-h-[150px] md:min-h-[200px]">
              <textarea 
                readOnly={isLocked}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                rows={8}
                placeholder="Dear Sir/Ma, I am writing to formally lodge a complaint regarding..."
                className="w-full bg-transparent border-none outline-none resize-none placeholder:text-slate-300 leading-[1.8] dark:text-slate-300"
              />
            </div>

            {/* Student Signature */}
            <div className="space-y-1 font-sans text-xs md:text-sm mb-8 md:mb-10">
              <p className="text-slate-600 dark:text-slate-400">Yours faithfully,</p>
              <div className="h-10 border-b border-slate-200 dark:border-slate-800 w-32 md:w-44 mb-2"></div>
              <p className="font-bold text-slate-900 dark:text-white uppercase tracking-tighter text-sm md:text-base">
                {currentUser?.name || 'Loading...'}
              </p>
              <p className="text-[10px] font-bold text-slate-500 tracking-widest uppercase">
                {currentUser?.matric || 'Loading...'}
              </p>
            </div>

            {/* OFFICIAL RESPONSE SECTION */}
            {initialData?.feedback && (
              <div className="mt-6 md:mt-8 p-4 md:p-6 bg-emerald-50 dark:bg-emerald-950 border-2 border-emerald-100 dark:border-emerald-900 rounded-2xl font-sans animate-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-2 w-2 bg-emerald-500 rounded-full animate-pulse" />
                  <h4 className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                    <CheckCircle2 size={14} /> Official Response
                  </h4>
                </div>
                <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium italic">
                  "{initialData.feedback}"
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 md:p-6 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex gap-3 shrink-0">
          {!isLocked ? (
            <>
              <button 
                type="button"
                disabled={isSubmitting}
                onClick={() => handleAction(true)} 
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl font-bold text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 transition-all text-xs md:text-sm"
              >
                <Save size={18} className="hidden xs:block" /> {initialData ? 'Update Draft' : 'Draft'}
              </button>
              <button 
                type="button"
                disabled={!isValid || isSubmitting} 
                onClick={() => handleAction(false)} 
                className="flex-[2] flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3.5 rounded-2xl font-bold shadow-lg shadow-red-500/20 transition-all text-xs md:text-sm"
              >
                {isSubmitting ? <Loader2 className="animate-spin" size={18} /> : (
                  <>
                    <Send size={18} className="hidden xs:block" /> Send Letter
                  </>
                )}
              </button>
            </>
          ) : (
            <button 
              type="button"
              onClick={onClose} 
              className="w-full py-4 bg-slate-900 dark:bg-white dark:text-slate-900 text-white rounded-2xl font-bold text-sm hover:opacity-90 transition-all shadow-xl"
            >
              Close Document
            </button>
          )}
        </div>
      </div>
    </div>
  );
}