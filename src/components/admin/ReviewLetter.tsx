"use client";

import React, { useState, useRef } from 'react';
import { X, Send, ChevronDown, Check, Printer, User, Tag } from 'lucide-react';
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
  const [status, setStatus] = useState(complaint?.status || 'PENDING');
  const [isStatusOpen, setIsStatusOpen] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  if (!isOpen || !complaint) return null;

  const currentStatus = STATUS_OPTIONS.find(o => o.value === status) || STATUS_OPTIONS[0];

  // Professional Print Handler with Letterhead
  const handlePrint = () => {
    const printContent = printRef.current;
    const windowPrint = window.open('', '', 'width=900,height=750');
    if (windowPrint && printContent) {
      windowPrint.document.write(`
        <html>
          <head>
            <title>MIU_Complaint_${complaint.id}</title>
            <style>
              body { font-family: 'Times New Roman', Times, serif; padding: 50px; line-height: 1.6; color: #111; max-width: 800px; margin: auto; }
              .letterhead { border-bottom: 3px solid #b91c1c; padding-bottom: 25px; margin-bottom: 40px; text-align: center; }
              .logo { height: 70px; margin-bottom: 10px; }
              .uni-name { text-transform: uppercase; font-weight: bold; font-size: 22px; color: #b91c1c; letter-spacing: 0.1em; }
              .motto { text-transform: uppercase; font-size: 10px; color: #666; font-weight: bold; }
              .date-ref { text-align: right; margin-bottom: 30px; font-size: 12px; font-family: sans-serif; }
              .subject { font-weight: bold; text-transform: uppercase; border-bottom: 1px dashed #ccc; padding-bottom: 5px; margin-bottom: 30px; font-size: 14px; }
              .body { font-size: 15px; min-h: 300px; whitespace: pre-wrap; }
              .signature { margin-top: 50px; }
            </style>
          </head>
          <body>
            <div class="letterhead">
              <img src="/logo.png" class="logo" alt="Logo"/>
              <div class="uni-name">Mewar International University</div>
              <div class="motto">Education for Knowledge, Peace and Prosperity</div>
            </div>
            <div class="date-ref">
              <p>REF: MIU/STD/${complaint.id}</p>
              <p>DATE: ${complaint.date}</p>
            </div>
            <div class="subject">SUBJECT: ${complaint.title}</div>
            <div class="body">${complaint.body.replace(/\n/g, '<br>')}</div>
            <div class="signature">
              <p>Yours faithfully,</p>
              <div style="border-bottom: 1px solid #aaa; width: 150px; margin-top: 40px; margin-bottom: 10px;"></div>
              <p><strong>${complaint.studentName}</strong></p>
              <p style="font-size: 12px;">${complaint.studentId}</p>
            </div>
          </body>
        </html>
      `);
      windowPrint.document.close();
      windowPrint.focus();
      setTimeout(() => {
        windowPrint.print();
        windowPrint.close();
      }, 500);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-900/30 backdrop-blur-sm p-6 font-sans">
      <div className="bg-white dark:bg-slate-900 w-full max-w-6xl h-[88vh] rounded-[2rem] shadow-2xl overflow-hidden flex flex-col border border-slate-200 dark:border-slate-800 animate-in zoom-in-95 duration-300">
        
        {/* Top Header */}
        <div className="px-8 py-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 bg-indigo-50 dark:bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-600">
              <Tag size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Reviewing Letter</p>
              <h2 className="text-sm font-bold text-slate-800 dark:text-slate-100 mt-1 uppercase">Case ID: {complaint.id}</h2>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-700 transition-all border border-slate-200 dark:border-slate-700"
            >
              <Printer size={16} /> Print Document
            </button>
            <button onClick={onClose} className="p-2.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
              <X size={20} className="text-slate-400" />
            </button>
          </div>
        </div>

        {/* Main Content Body */}
        <div className="flex-1 flex overflow-hidden">
          
          {/* Left Side: The Letter (Scrollable, Styled like Submission) */}
          <div className="flex-1 overflow-y-auto p-12 border-r border-slate-100 dark:border-slate-800 bg-white" ref={printRef}>
            <div className="max-w-3xl mx-auto font-serif text-slate-950 p-8 border border-slate-100 rounded-xl shadow-sm">
              
              {/* Formal Letterhead */}
              <div className="flex items-center justify-center gap-6 border-b-2 border-red-700 pb-6 mb-10">
                <div className="relative h-16 w-16 shrink-0"><Image src="/logo.png" alt="MIU Logo" fill className="object-contain" priority /></div>
                <div className="text-center">
                  <h2 className="text-2xl font-black uppercase tracking-tighter text-red-700 leading-tight">Mewar International University</h2>
                  <p className="text-[10px] uppercase font-bold text-slate-500 tracking-[0.2em]">Education for Knowledge, Peace and Prosperity</p>
                </div>
              </div>

              {/* Date / Ref Section */}
              <div className="flex justify-between items-start mb-10 font-sans text-xs font-bold text-slate-400">
                <p>Ref: MIU/STD/${complaint.id}</p>
                <p>Date: ${complaint.date}</p>
              </div>

              {/* Subject Line */}
              <div className="mb-10 flex gap-2 items-baseline border-b border-dashed border-slate-200 pb-1">
                <p className="font-bold uppercase text-xs shrink-0 text-slate-400">Subject:</p>
                <p className="font-bold uppercase text-sm tracking-tight text-slate-900">{complaint.title}</p>
              </div>

              {/* Formal Body Text */}
              <div className="mb-14 text-base leading-relaxed text-slate-800 whitespace-pre-wrap min-h-[300px]">
                {complaint.body}
              </div>

              {/* Signature Block */}
              <div className="space-y-1 font-sans text-sm">
                <p>Yours faithfully,</p>
                <div className="h-12 border-b border-slate-200 w-44 mb-2"></div>
                <p className="font-bold text-slate-900 uppercase tracking-tighter text-base">{complaint.studentName}</p>
                <p className="text-xs font-bold text-slate-500 tracking-widest uppercase">{complaint.studentId}</p>
              </div>

            </div>
          </div>

          {/* Right Side: Actions (Static) */}
          <div className="w-[380px] p-10 flex flex-col bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800">
            <div className="space-y-8 flex-1">
              {/* Custom Status Picker */}
              <div className="space-y-3 relative">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Update Processing Status</label>
                <button 
                  onClick={() => setIsStatusOpen(!isStatusOpen)}
                  className="w-full flex items-center justify-between px-5 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl text-xs font-bold transition-all hover:border-indigo-500/30"
                >
                  <div className="flex items-center gap-3">
                    <span className={`h-2 w-2 rounded-full ${currentStatus.dot}`}></span>
                    <span className={currentStatus.color}>{currentStatus.label}</span>
                  </div>
                  <ChevronDown size={16} className={`text-slate-400 transition-transform duration-300 ${isStatusOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isStatusOpen && (
                  <div className="absolute z-50 w-full mt-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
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

              {/* Feedback Area */}
              <div className="space-y-3">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Official Feedback / Response</label>
                <textarea 
                  rows={10}
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Draft your response to the student..."
                  className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-2xl text-sm outline-none focus:ring-2 ring-indigo-500/10 transition-all resize-none placeholder:text-slate-400 leading-relaxed font-medium"
                />
              </div>
            </div>

            <button 
              onClick={() => onUpdateStatus(complaint.id, status, feedback)}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4.5 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-xl shadow-indigo-500/20 text-xs uppercase tracking-widest"
            >
              <Send size={18} />
              Process & Notify Student
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}