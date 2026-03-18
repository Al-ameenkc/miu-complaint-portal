"use client";

import React, { useState, useEffect, useRef } from 'react';
import { 
  Plus, Clock, AlertCircle, LayoutDashboard, FileText, LogOut,
  User as UserIcon, Moon, Sun, Bell, Loader2, CheckCircle, MessageSquare, X, ChevronLeft
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { supabase } from '@/utils/supabase';

import Profile from '@/components/dashboard/Profile';
import LodgeComplaint from '@/components/dashboard/LodgeComplaint';

interface Complaint {
  id: string;
  title: string;
  category: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'RESOLVED' | 'DRAFT';
  date: string;
  body: string;
  feedback?: string;
  is_read: boolean;
}

export default function StudentDashboard() {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  
  const [studentProfile, setStudentProfile] = useState<any>(null);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const notificationRef = useRef<HTMLDivElement>(null);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric' 
    });
  };

  const fetchComplaints = async (studentId: string) => {
    const { data, error } = await supabase
      .from('complaints')
      .select('*')
      .eq('student_id', studentId)
      .order('updated_at', { ascending: false });

    if (!error && data) {
      setComplaints(data.map(c => ({
        id: c.id,
        title: c.title,
        category: c.category,
        status: c.status,
        date: formatDate(c.created_at),
        body: c.body,
        feedback: c.feedback,
        is_read: c.is_read
      })));
    }
  };

  const handleComplaintSubmit = async (data: any) => {
    const sessionData = localStorage.getItem('student_session');
    if (!sessionData) return;
    const studentId = JSON.parse(sessionData).id;

    const { error } = await supabase.from('complaints').upsert({
      id: selectedComplaint?.id, 
      student_id: studentId,
      title: data.title,
      category: data.category,
      body: data.body,
      status: data.status,
      is_read: false,
    });

    if (!error) {
      setIsModalOpen(false);
      fetchComplaints(studentId);
    }
  };

  // INTERCEPT BROWSER BACK BUTTON
  useEffect(() => {
    if (activeTab === 'profile') {
      window.history.pushState(null, '', window.location.href);
      
      const handlePopState = () => {
        setActiveTab('dashboard');
      };

      window.addEventListener('popstate', handlePopState);
      return () => window.removeEventListener('popstate', handlePopState);
    }
  }, [activeTab]);

  useEffect(() => {
    let channel: any;
    const initializeDashboard = async () => {
      const sessionData = localStorage.getItem('student_session');
      if (!sessionData) { router.push('/login'); return; }

      try {
        const parsedSession = JSON.parse(sessionData);
        const { data: profile } = await supabase.from('students').select('*').eq('id', parsedSession.id).single();
        setStudentProfile(profile);
        await fetchComplaints(parsedSession.id);

        channel = supabase
          .channel('schema-db-changes')
          .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'complaints', filter: `student_id=eq.${parsedSession.id}` }, 
            () => fetchComplaints(parsedSession.id)
          ).subscribe();
      } catch (err) {
        console.error("Dashboard Init Error:", err);
      } finally {
        setLoading(false);
        setMounted(true);
      }
    };
    initializeDashboard();
    return () => { if (channel) supabase.removeChannel(channel); };
  }, [router]);

  const markAsReadInDB = async (complaintId: string) => {
    const complaint = complaints.find(c => c.id === complaintId);
    if (complaint?.feedback && !complaint.is_read) {
      const { error } = await supabase.from('complaints').update({ is_read: true }).eq('id', complaintId);
      if (!error) {
        setComplaints(prev => prev.map(c => c.id === complaintId ? { ...c, is_read: true } : c));
      }
    }
  };

  const allFeedback = complaints.filter(c => c.feedback && c.feedback.trim() !== "");
  const unreadCount = allFeedback.filter(c => !c.is_read).length;

  const stats = {
    total: complaints.length,
    pending: complaints.filter(c => c.status === 'PENDING' || c.status === 'IN_PROGRESS').length,
    resolved: complaints.filter(c => c.status === 'RESOLVED').length
  };

  if (!mounted || loading) return <div className="h-screen w-full flex items-center justify-center bg-slate-50 dark:bg-slate-950"><Loader2 className="animate-spin text-indigo-600" size={32} /></div>;

  return (
    <div className="flex h-screen w-full bg-slate-50 dark:bg-slate-950 overflow-hidden font-sans">
      <aside className="hidden md:flex w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex-col shrink-0">
        <div className="p-8 text-indigo-600 dark:text-indigo-400 font-black text-xl tracking-tighter uppercase flex items-center gap-3">
          <div className="bg-indigo-600 p-1.5 rounded-xl text-white shadow-lg shadow-indigo-500/20"><AlertCircle size={22} /></div>
          MIU PORTAL
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center gap-3 px-4 py-4 rounded-2xl font-bold text-sm transition-all text-left ${activeTab === 'dashboard' ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
            <LayoutDashboard size={20} /> Dashboard
          </button>
          <button onClick={() => setActiveTab('profile')} className={`w-full flex items-center gap-3 px-4 py-4 rounded-2xl font-bold text-sm transition-all text-left ${activeTab === 'profile' ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
            <UserIcon size={20} /> Profile
          </button>
        </nav>
        <div className="p-4 border-t border-slate-100 dark:border-slate-800">
          <button onClick={() => { localStorage.removeItem('student_session'); router.push('/login'); }} className="w-full flex items-center gap-3 px-4 py-4 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all text-left"><LogOut size={20} /> Logout</button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shrink-0 relative">
          <div className="flex items-center justify-between px-4 md:px-8 py-5">
            <h1 className="hidden md:block text-xs font-black text-slate-400 uppercase tracking-[0.3em]">Institutional Support</h1>
            
            {/* Mobile Navigation Logic */}
            <div className="md:hidden flex items-center gap-2">
              {activeTab === 'profile' ? (
                <button 
                  onClick={() => setActiveTab('dashboard')} 
                  className="flex items-center gap-1 text-indigo-600 font-bold text-sm"
                >
                  <ChevronLeft size={20} /> Back
                </button>
              ) : (
                <div className="flex items-center gap-2 text-indigo-600 font-black text-lg">
                  <AlertCircle size={24} /> <span>MIU</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-4">
              <div className="relative" ref={notificationRef}>
                <button onClick={() => setShowNotifications(!showNotifications)} className={`p-2.5 rounded-xl transition-all relative ${showNotifications ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}>
                  <Bell size={20} />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-600 text-white text-[10px] font-black rounded-full flex items-center justify-center border-2 border-white dark:border-slate-900">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {showNotifications && (
                  <div className="fixed md:absolute top-20 left-4 right-4 md:left-auto md:right-0 md:w-96 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 z-[100] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                    <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
                      <h3 className="text-sm font-black uppercase tracking-widest text-slate-800 dark:text-slate-100">Official Responses</h3>
                      <button onClick={() => setShowNotifications(false)} className="text-slate-400 hover:text-slate-600 transition-colors"><X size={18}/></button>
                    </div>
                    <div className="max-h-[400px] overflow-y-auto">
                      {allFeedback.length === 0 ? (
                        <div className="p-10 text-center">
                          <MessageSquare className="mx-auto text-slate-200 dark:text-slate-700 mb-3" size={40} />
                          <p className="text-xs text-slate-400 font-bold uppercase tracking-tighter">No feedback yet.</p>
                        </div>
                      ) : (
                        allFeedback.map((c) => (
                          <div key={c.id} onClick={() => { setSelectedComplaint(c); setIsModalOpen(true); setShowNotifications(false); markAsReadInDB(c.id); }} className={`p-5 border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer relative transition-all ${!c.is_read ? 'bg-indigo-50/40 dark:bg-indigo-900/10' : ''}`}>
                            {!c.is_read && <div className="absolute top-6 right-5 h-2 w-2 bg-red-500 rounded-full" />}
                            <div className="flex justify-between mb-1">
                              <p className="text-[10px] font-black text-indigo-500 uppercase">{c.category}</p>
                              <p className="text-[9px] font-bold text-slate-400">{c.date}</p>
                            </div>
                            <p className="text-xs font-bold text-slate-800 dark:text-slate-100 mb-2 line-clamp-1">{c.title}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
              
              <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600">
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              
              <button onClick={() => setActiveTab('profile')} className="h-10 w-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black shadow-lg">
                {studentProfile?.full_name?.charAt(0).toUpperCase()}
              </button>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto space-y-6 md:space-y-8">
            {activeTab === 'profile' ? <Profile /> : (
              <>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">Dashboard</h2>
                    <p className="hidden md:block text-slate-500 dark:text-slate-400 mt-1 font-medium">Track institutional responses and letter status.</p>
                  </div>
                  <button onClick={() => { setSelectedComplaint(null); setIsModalOpen(true); }} className="w-full md:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3.5 rounded-2xl font-bold shadow-xl shadow-indigo-500/20 flex items-center justify-center gap-2">
                    <Plus size={20} /> Lodge New Complaint
                  </button>
                </div>

                {/* Status Cards - One line on all screens */}
                <div className="grid grid-cols-3 gap-2 md:gap-6">
                  {[
                    { label: 'Total', val: stats.total, icon: <FileText className="h-4 w-4 md:h-6 md:w-6" />, bg: 'bg-blue-50 dark:bg-blue-900/20', text: 'text-blue-600 dark:text-blue-400' },
                    { label: 'Pending', val: stats.pending, icon: <Clock className="h-4 w-4 md:h-6 md:w-6" />, bg: 'bg-amber-50 dark:bg-amber-900/20', text: 'text-amber-600 dark:text-amber-400' },
                    { label: 'Resolved', val: stats.resolved, icon: <CheckCircle className="h-4 w-4 md:h-6 md:w-6" />, bg: 'bg-emerald-50 dark:bg-emerald-900/20', text: 'text-emerald-600 dark:text-emerald-400' },
                  ].map((stat, i) => (
                    <div key={i} className="bg-white dark:bg-slate-900 p-3 md:p-6 rounded-2xl md:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center md:items-start text-center md:text-left">
                      <div className={`h-8 w-8 md:h-12 md:w-12 ${stat.bg} ${stat.text} rounded-lg md:rounded-2xl flex items-center justify-center mb-2 md:mb-4`}> {stat.icon} </div>
                      <p className="text-slate-500 dark:text-slate-400 text-[8px] md:text-xs font-bold uppercase tracking-tight md:tracking-widest truncate w-full">{stat.label}</p>
                      <p className="text-lg md:text-3xl font-bold text-slate-900 dark:text-white mt-0.5">{stat.val}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                  <div className="px-6 md:px-8 py-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-800/30">
                    <h3 className="font-bold text-slate-800 dark:text-slate-200">Recent Activity</h3>
                  </div>
                  
                  <div className="hidden md:block overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="text-slate-400 text-[10px] uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 font-black">
                          <th className="px-8 py-5">Letter Subject</th>
                          <th className="px-8 py-5">Department</th>
                          <th className="px-8 py-5 text-center">Status</th>
                          <th className="px-8 py-5 text-right">Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {complaints.map((item) => (
                          <tr key={item.id} onClick={() => { setSelectedComplaint(item); setIsModalOpen(true); markAsReadInDB(item.id); }} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors group cursor-pointer">
                            <td className="px-8 py-5">
                              <div className="flex items-center gap-2">
                                <p className="text-slate-900 dark:text-slate-100 font-bold group-hover:text-indigo-600">{item.title}</p>
                                {item.feedback && !item.is_read && <span className="h-1.5 w-1.5 bg-red-500 rounded-full" />}
                              </div>
                              <p className="text-[10px] text-slate-400 font-bold uppercase">REF: {item.id.slice(0, 8).toUpperCase()}</p>
                            </td>
                            <td className="px-8 py-5 text-xs text-slate-600 dark:text-slate-400 font-bold">{item.category}</td>
                            <td className="px-8 py-5 text-center">
                              <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest ${item.status === 'RESOLVED' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>{item.status}</span>
                            </td>
                            <td className="px-8 py-5 text-right font-mono text-[11px] text-slate-400 font-bold">{item.date}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="md:hidden divide-y divide-slate-100 dark:divide-slate-800">
                    {complaints.length === 0 ? (
                      <div className="p-10 text-center text-slate-400 text-sm">No records found.</div>
                    ) : (
                      complaints.map((item) => (
                        <div key={item.id} onClick={() => { setSelectedComplaint(item); setIsModalOpen(true); markAsReadInDB(item.id); }} className="p-4 active:bg-slate-50 dark:active:bg-slate-800 flex justify-between items-center">
                          <div className="min-w-0 pr-2">
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">{item.title}</p>
                              {item.feedback && !item.is_read && <span className="h-2 w-2 bg-red-500 rounded-full shrink-0" />}
                            </div>
                            <p className="text-[10px] text-slate-400 font-bold uppercase">{item.category}</p>
                          </div>
                          <div className="shrink-0 text-right">
                             <span className={`px-2 py-0.5 rounded-lg text-[8px] font-black uppercase ${item.status === 'RESOLVED' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>{item.status}</span>
                             <p className="text-[9px] text-slate-400 mt-1">{item.date}</p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </main>

      <LodgeComplaint 
        isOpen={isModalOpen} 
        onClose={() => { setIsModalOpen(false); setSelectedComplaint(null); }} 
        initialData={selectedComplaint}
        onSubmit={handleComplaintSubmit}
        isReadOnly={!!selectedComplaint && selectedComplaint.status !== 'DRAFT'}
      />
    </div>
  );
}