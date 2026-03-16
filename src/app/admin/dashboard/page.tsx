"use client";

import React, { useState, useEffect } from 'react';
import { 
  LogOut,
  ShieldCheck,
  Search,
  ArrowUpRight,
  Inbox,
  History,
  Clock,
  Filter
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import ThemeToggle from '@/components/ThemeToggle';
import ReviewLetter from '@/components/admin/ReviewLetter';
import StudentProfileModal from '@/components/admin/StudentProfileModal';

interface Complaint {
  id: string;
  studentName: string;
  studentId: string;
  title: string;
  category: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'RESOLVED';
  date: string;
  body: string;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [view, setView] = useState<'active' | 'resolved'>('active');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PENDING' | 'IN_PROGRESS'>('ALL');
  const [role] = useState('Academic & Exams'); 
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [profileData, setProfileData] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const [allComplaints, setAllComplaints] = useState<Complaint[]>([
    { 
      id: '1', 
      studentName: 'Kachalla Al Ameen Mustapha',
      studentId: 'MIUSTD2022532',
      title: 'Missing Grade in CSC 401', 
      category: 'Academic & Exams', 
      status: 'PENDING', 
      date: '10 Mar 2026',
      body: "I am writing to formally complain about my missing grade for CSC 401..." 
    }
  ]);

  useEffect(() => setMounted(true), []);

  const handleOpenProfile = (e: React.MouseEvent, complaint: any) => {
    e.stopPropagation();
    setProfileData({
      name: complaint.studentName,
      id: complaint.studentId,
      dept: "Computer Science", 
      email: `${complaint.studentId.toLowerCase()}@miu.edu.ng`,
      level: "400L",
      dob: "2002-05-13"
    });
    setIsProfileOpen(true);
  };

  const handleUpdateStatus = (id: string, newStatus: any, feedback: string) => {
    setAllComplaints(prev => prev.map(c => 
      c.id === id ? { ...c, status: newStatus } : c
    ));
    setIsReviewOpen(false);
  };

  if (!mounted) return null;

  const filteredComplaints = allComplaints.filter(c => {
    const matchesDept = c.category === role;
    const matchesView = view === 'active' ? c.status !== 'RESOLVED' : c.status === 'RESOLVED';
    const matchesQuickFilter = statusFilter === 'ALL' || c.status === statusFilter;
    const matchesSearch = c.studentName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.studentId.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesView && matchesQuickFilter && matchesSearch;
  });

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans">
      <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col shrink-0">
        <div className="p-6">
          <div className="flex items-center gap-2 font-bold text-xl text-indigo-600 dark:text-indigo-400 tracking-tight">
            <ShieldCheck size={22} />
            MIU Portal
          </div>
          <div className="mt-8 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
            <p className="text-[9px] uppercase tracking-widest text-slate-400 font-bold mb-1">Department</p>
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">{role}</p> 
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-2">
          <button onClick={() => { setView('active'); setStatusFilter('ALL'); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${view === 'active' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
            <Inbox size={18} /> Active Inbox
          </button>
          <button onClick={() => setView('resolved')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${view === 'resolved' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
            <History size={18} /> Archive
          </button>
        </nav>

        <div className="p-4 border-t border-slate-100 dark:border-slate-800">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition font-bold text-[11px] uppercase tracking-widest">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-8 py-5 flex items-center justify-between">
          <h1 className="text-lg font-bold text-slate-800 dark:text-slate-100 tracking-tight">Manage Correspondence</h1>
          <div className="flex items-center gap-5">
             <ThemeToggle />
             <div className="h-8 w-8 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center font-bold text-xs text-slate-600 dark:text-slate-300">AM</div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto space-y-6">
            
            {/* Action Bar: Quick Filters + Search */}
            <div className="flex flex-col xl:flex-row gap-4 items-center justify-between">
              <div className="flex items-center gap-2 p-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
                <button 
                  onClick={() => setStatusFilter('ALL')}
                  className={`px-5 py-2 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all ${statusFilter === 'ALL' ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : 'text-slate-400 hover:bg-slate-50'}`}
                >
                  All
                </button>
                <button 
                  onClick={() => setStatusFilter('PENDING')}
                  className={`px-5 py-2 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all ${statusFilter === 'PENDING' ? 'bg-amber-500 text-white' : 'text-slate-400 hover:bg-slate-50'}`}
                >
                  Pending
                </button>
                <button 
                  onClick={() => setStatusFilter('IN_PROGRESS')}
                  className={`px-5 py-2 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all ${statusFilter === 'IN_PROGRESS' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-50'}`}
                >
                  In Progress
                </button>
              </div>

              <div className="relative w-full xl:w-96">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name or matric number..." 
                  className="w-full pl-11 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm outline-none focus:ring-2 ring-indigo-500/20 transition-all font-medium" 
                />
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-slate-400 text-[10px] uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 font-bold">
                    <th className="px-6 py-4">Student</th>
                    <th className="px-6 py-4">Subject</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">View</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredComplaints.map((c) => (
                    <tr key={c.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors cursor-pointer group" onClick={() => { setSelectedComplaint(c); setIsReviewOpen(true); }}>
                      <td className="px-6 py-5">
                        <div onClick={(e) => handleOpenProfile(e, c)} className="hover:text-indigo-600 transition-colors inline-block">
                          <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{c.studentName}</p>
                          <p className="text-[10px] font-mono font-medium text-slate-400 uppercase tracking-widest">{c.studentId}</p>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <p className="text-sm font-medium text-slate-600 dark:text-slate-400 line-clamp-1">{c.title}</p>
                        <p className="text-[9px] font-bold text-indigo-400 uppercase tracking-tighter mt-0.5">{c.date}</p>
                      </td>
                      <td className="px-6 py-5">
                        <span className={`px-3 py-1 rounded-lg text-[9px] font-bold uppercase tracking-widest ${
                          c.status === 'RESOLVED' ? 'bg-emerald-50 text-emerald-600' : 
                          c.status === 'PENDING' ? 'bg-amber-50 text-amber-600' : 
                          'bg-blue-50 text-blue-600'
                        }`}>{c.status}</span>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <div className="h-8 w-8 bg-slate-50 dark:bg-slate-800 text-slate-400 group-hover:bg-indigo-600 group-hover:text-white rounded-lg flex items-center justify-center transition-all ml-auto">
                          <ArrowUpRight size={16} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      <ReviewLetter isOpen={isReviewOpen} complaint={selectedComplaint} onClose={() => setIsReviewOpen(false)} onUpdateStatus={handleUpdateStatus} />
      <StudentProfileModal isOpen={isProfileOpen} student={profileData} onClose={() => setIsProfileOpen(false)} />
    </div>
  );
}