"use client";

import React, { useState, useRef, useEffect } from 'react';
import { X, Send, ChevronDown, Check, Printer, Tag, FileText, Settings2 } from 'lucide-react';
import Image from 'next/image';

interface ReviewLetterProps {
  isOpen: boolean;
  onClose: () => void;
  complaint: any;
  onUpdateStatus: (id: string, status: string, feedback: string) => void;
}

const STATUS_OPTIONS = [
  { label: 'Pending', value: 'PENDING', color: 'text-amber-600', dot: 'bg-amber-500' },
  { label: 'In Progress', value: 'IN_PROGRESS', color: 'text-blue-600', dot: 'bg-blue-500' },
  { label: 'Resolved', value: 'RESOLVED', color: 'text-emerald-600', dot: 'bg-emerald-500' }
];

export default function ReviewLetter({ isOpen, onClose, complaint, onUpdateStatus }: ReviewLetterProps) {
  const [feedback, setFeedback] = useState('');
  const [status, setStatus] = useState('PENDING');
  const [isStatusOpen, setIsStatusOpen] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (complaint) {
      setFeedback(complaint.feedback || '');
      setStatus(complaint.status || 'PENDING');
    }
  }, [complaint, isOpen]);

  if (!isOpen || !complaint) return null;

  const currentStatus = STATUS_OPTIONS.find(o => o.value === status) || STATUS_OPTIONS[0];

  const handlePrint = () => {
    const printContent = printRef.current;
    const windowPrint = window.open('', '', 'width=900,height=750');
    if (windowPrint && printContent) {
      windowPrint.document.write(`
        <html>
          <head>
            <title>MIU_Complaint_${complaint.id}</title>
            <style>
              body { font-family: 'Times New Roman', Times, serif; padding: 40px; line-height: 1.6; color: #111; max-width: 800px; margin: auto; }
              .letterhead { border-bottom: 3px solid #b91c1c; padding-bottom: 20px; margin-bottom: 30px; text-align: center; }
              .logo { height: 60px; margin-bottom: 10px; }
              .uni-name { text-transform: uppercase; font-weight: bold; font-size: 20px; color: #b91c1c; }
              .motto { text-transform: uppercase; font-size: 9px; color: #666; font-bold; }
              .date-ref { text-align: right; margin-bottom: 20px; font-size: 11px; }
              .subject { font-weight: bold; text-transform: uppercase; border-bottom: 1px dashed #ccc; padding-bottom: 5px; margin-bottom: 20px; font-size: 13px; }
              .body { font-size: 14px; white-space: pre-wrap; min-height: 250px; }
              .signature { margin-top: 40px; }
            </style>
          </head>
          <body>
            <div class="letterhead">
              <img src="/logo.png" class="logo" />
              <div class="uni-name">Mewar International University</div>
              <div class="motto">Education for Knowledge, Peace and Prosperity</div>
            </div>
            <div class="date-ref"><p>REF: MIU/STD/${complaint.id}</p><p>DATE: ${complaint.date}</p></div>
            <div class="subject">SUBJECT: ${complaint.title}</div>
            <div class="body">${complaint.body.replace(/\n/g, '<br>')}</div>
            <div class="signature">
              <p>Yours faithfully,</p>
              <div style="border-bottom: 1px solid #aaa; width: 140px; margin-top: 30px; margin-bottom: 10px;"></div>
              <p><strong>${complaint.studentName}</strong></p>
              <p style="font-size: 11px;">${complaint.studentId}</p>
            </div>
          </body>
        </html>
      `);
      windowPrint.document.close();
      windowPrint.focus();
      setTimeout(() => { windowPrint.print(); windowPrint.close(); }, 500);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-end md:items-center justify-center bg-slate-900/40 backdrop-blur-sm p-0 md:p-6 font-sans">
      <div className="bg-white dark:bg-slate-950 w-full max-w-6xl h-[92vh] md:h-[88vh] rounded-t-[2.5rem] md:rounded-[2rem] shadow-2xl overflow-hidden flex flex-col border border-slate-200 dark:border-slate-800 animate-in slide-in-from-bottom md:zoom-in-95 duration-300">
        
        {/* Header */}
        <div className="px-6 md:px-8 py-4 md:py-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-950 sticky top-0 z-10">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="hidden xs:flex h-9 w-9 md:h-10 md:w-10 bg-indigo-50 dark:bg-indigo-500/10 rounded-xl items-center justify-center text-indigo-600">
              <Tag size={18} className="md:w-5 md:h-5" />
            </div>
            <div>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none">Reviewing Letter</p>
              <h2 className="text-xs md:text-sm font-bold text-slate-800 dark:text-slate-100 mt-1 uppercase truncate max-w-[150px] md:max-w-none">ID: {complaint.id}</h2>
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-3">
            <button 
              onClick={handlePrint}
              className="p-2.5 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 transition-all"
              title="Print Document"
            >
              <Printer size={18} />
            </button>
            <button onClick={onClose} className="p-2.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
              <X size={20} className="text-slate-400" />
            </button>
          </div>
        </div>

        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          
          {/* Letter Body (Scrollable area) */}
          <div className="flex-1 overflow-y-auto p-6 md:p-12 bg-slate-50/50 dark:bg-slate-950/50" ref={printRef}>
            <div className="max-w-3xl mx-auto font-serif text-slate-950 bg-white p-6 md:p-10 rounded-2xl md:rounded-xl shadow-sm border border-slate-100">
              
              <div className="flex flex-col items-center gap-3 border-b-2 border-red-700 pb-6 mb-8 text-center">
                <div className="relative h-12 w-12 md:h-16 md:w-16"><Image src="/logo.png" alt="Logo" fill className="object-contain" priority /></div>
                <div>
                  <h2 className="text-lg md:text-2xl font-black uppercase tracking-tighter text-red-700 leading-tight">Mewar International University</h2>
                  <p className="text-[8px] md:text-[10px] uppercase font-bold text-slate-500 tracking-[0.15em]">Education for Knowledge, Peace and Prosperity</p>
                </div>
              </div>

              <div className="flex justify-between items-start mb-8 font-sans text-[10px] font-bold text-slate-400 uppercase">
                <p>Ref: {complaint.id.slice(0,8)}</p>
                <p>{complaint.date}</p>
              </div>

              <div className="mb-8 border-b border-dashed border-slate-200 pb-2">
                <p className="font-bold uppercase text-[10px] text-slate-400 mb-1">Subject:</p>
                <p className="font-bold uppercase text-xs md:text-sm tracking-tight text-slate-900 leading-snug">{complaint.title}</p>
              </div>

              <div className="mb-10 text-sm md:text-base leading-relaxed text-slate-800 whitespace-pre-wrap min-h-[200px] md:min-h-[300px]">
                {complaint.body}
              </div>

              <div className="space-y-1 font-sans">
                <p className="text-xs">Yours faithfully,</p>
                <div className="h-10 border-b border-slate-200 w-32 md:w-44 mb-2"></div>
                <p className="font-bold text-slate-900 uppercase tracking-tighter text-sm md:text-base">{complaint.studentName}</p>
                <p className="text-[10px] font-bold text-slate-500 tracking-widest uppercase">{complaint.studentId}</p>
              </div>
            </div>
          </div>

          {/* Action Sidebar / Bottom Sheet on Mobile */}
          <div className="w-full md:w-[350px] lg:w-[400px] p-6 md:p-10 bg-white dark:bg-slate-900 border-t md:border-t-0 md:border-l border-slate-200 dark:border-slate-800 flex flex-col shrink-0">
            <div className="space-y-6 md:space-y-8 flex-1 overflow-y-auto no-scrollbar pb-6 md:pb-0">
              
              {/* Status Selector */}
              <div className="space-y-3 relative">
                <label className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
                  <Settings2 size={12} /> Update Status
                </label>
                <button 
                  onClick={() => setIsStatusOpen(!isStatusOpen)}
                  className="w-full flex items-center justify-between px-5 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl text-xs font-bold transition-all"
                >
                  <div className="flex items-center gap-3">
                    <span className={`h-2 w-2 rounded-full ${currentStatus.dot}`}></span>
                    <span className={currentStatus.color}>{currentStatus.label}</span>
                  </div>
                  <ChevronDown size={16} className={`text-slate-400 transition-transform ${isStatusOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isStatusOpen && (
                  <div className="absolute z-[210] w-full mt-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2">
                    {STATUS_OPTIONS.map((opt) => (
                      <button 
                        key={opt.value}
                        onClick={() => { setStatus(opt.value); setIsStatusOpen(false); }}
                        className="w-full px-5 py-4 text-left text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-700/50 flex items-center justify-between transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <span className={`h-1.5 w-1.5 rounded-full ${opt.dot}`}></span>
                          <span className={opt.color}>{opt.label}</span>
                        </div>
                        {status === opt.value && <Check size={14} className="text-indigo-600" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Feedback Textarea */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
                  <FileText size={12} /> Staff Response
                </label>
                <textarea 
                  rows={window?.innerWidth < 768 ? 4 : 8}
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Draft response to student..."
                  className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-2xl text-sm outline-none focus:ring-2 ring-indigo-500/10 transition-all resize-none leading-relaxed font-medium"
                />
              </div>
            </div>

            {/* Submit Button - Sticky at bottom of panel */}
            <div className="pt-4 md:pt-6 mt-auto">
              <button 
                onClick={() => onUpdateStatus(complaint.id, status, feedback)}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-xl shadow-indigo-500/20 text-xs uppercase tracking-widest active:scale-95"
              >
                <Send size={18} /> Notify Student
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}