"use client";

import React, { useState, useEffect } from 'react';
import { 
  LogOut,
  ShieldCheck,
  Search,
  ArrowUpRight,
  Inbox,
  History,
  Loader2,
  Sparkles,
  Menu,
  X
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/utils/supabase';
import ThemeToggle from '@/components/ThemeToggle';
import ReviewLetter from '@/components/admin/ReviewLetter';

export default function AdminDashboard() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [adminData, setAdminData] = useState<any>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const [view, setView] = useState<'new' | 'active' | 'resolved'>('new');
  const [allComplaints, setAllComplaints] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [selectedComplaint, setSelectedComplaint] = useState<any | null>(null);
  const [isReviewOpen, setIsReviewOpen] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const session = localStorage.getItem('admin_session');
      if (!session) {
        router.replace('/admin/login');
        return;
      }
      const parsedAdmin = JSON.parse(session);
      setAdminData(parsedAdmin);
      setMounted(true);
      await fetchComplaints(parsedAdmin.role);
      setIsLoading(false);
    };
    checkAuth();
  }, [router]);

  const fetchComplaints = async (role: string) => {
    const { data, error } = await supabase
      .from('complaints')
      .select(`*, students (full_name, matric_no, department)`)
      .eq('category', role)
      .not('status', 'ilike', 'draft') 
      .order('created_at', { ascending: false });

    if (!error && data) {
      setAllComplaints(data.map(c => ({
        ...c,
        id: c.id,
        studentName: c.students.full_name,
        studentId: c.students.matric_no,
        title: c.title,
        status: c.status?.toUpperCase(),
        feedback: c.feedback,
        date: new Date(c.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }),
        body: c.body
      })));
    }
  };

  const handleUpdateStatus = async (id: string, status: string, feedback: string) => {
    try {
      const { error } = await supabase
        .from('complaints')
        .update({ status, feedback, updated_at: new Date().toISOString() })
        .eq('id', id);
      if (error) throw error;
      setIsReviewOpen(false);
      if (adminData) await fetchComplaints(adminData.role);
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_session');
    router.replace('/admin/login');
  };

  if (!mounted || isLoading) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-white dark:bg-slate-950">
        <Loader2 className="animate-spin text-indigo-600 mb-4" size={40} />
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-slate-400">Verifying Credentials...</p>
      </div>
    );
  }

  const hasNewComplaints = allComplaints.some(c => c.status === 'PENDING');

  const filteredComplaints = allComplaints.filter(c => {
    const matchesSearch = c.studentName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.studentId.toLowerCase().includes(searchQuery.toLowerCase());
    let matchesView = false;
    if (view === 'new') matchesView = c.status === 'PENDING';
    else if (view === 'active') matchesView = c.status === 'IN_PROGRESS' || c.status === 'PENDING';
    else if (view === 'resolved') matchesView = c.status === 'RESOLVED';
    return matchesView && matchesSearch;
  });

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-6">
        <div className="flex items-center gap-2 font-bold text-xl text-indigo-600 dark:text-indigo-400 tracking-tight">
          <ShieldCheck size={22} /> MIU Portal
        </div>
        <div className="mt-8 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
          <p className="text-[9px] uppercase tracking-widest text-slate-400 font-bold mb-1">Department</p>
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 truncate">{adminData?.role}</p> 
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        <button onClick={() => { setView('new'); setIsMobileMenuOpen(false); }} className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all ${view === 'new' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
          <div className="flex items-center gap-3">
            <Sparkles size={18} /> New
          </div>
          {hasNewComplaints && <div className="h-2 w-2 bg-red-500 rounded-full animate-pulse" />}
        </button>
        <button onClick={() => { setView('active'); setIsMobileMenuOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${view === 'active' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
          <Inbox size={18} /> Inbox
        </button>
        <button onClick={() => { setView('resolved'); setIsMobileMenuOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${view === 'resolved' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
          <History size={18} /> Archive
        </button>
      </nav>

      <div className="p-4 border-t border-slate-100 dark:border-slate-800">
        <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition font-bold text-[11px] uppercase tracking-widest">
          <LogOut size={16} /> Logout Staff
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex-col shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-72 bg-white dark:bg-slate-900 shadow-2xl animate-in slide-in-from-left duration-300">
            <SidebarContent />
            <button onClick={() => setIsMobileMenuOpen(false)} className="absolute top-6 right-4 p-2 text-slate-400"><X size={20}/></button>
          </aside>
        </div>
      )}

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden p-2 -ml-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
              <Menu size={24} />
            </button>
            <div>
              <h1 className="text-base lg:text-lg font-bold text-slate-800 dark:text-slate-100">Staff Dashboard</h1>
              <p className="hidden xs:block text-[9px] text-slate-400 font-bold uppercase tracking-widest">{view} entries</p>
            </div>
          </div>
          <div className="flex items-center gap-3 lg:gap-5">
             <ThemeToggle />
             <div className="h-8 w-8 lg:h-9 lg:w-9 bg-indigo-600 rounded-full flex items-center justify-center font-bold text-xs text-white uppercase shadow-inner shrink-0">
               {adminData?.name?.charAt(0)}
             </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name or matric..." 
                className="w-full pl-11 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm outline-none focus:ring-2 ring-indigo-500/20 shadow-sm" 
              />
            </div>

            {/* Desktop Table View */}
            <div className="hidden md:block bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-slate-400 text-[10px] uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 font-bold">
                    <th className="px-6 py-4">Student</th>
                    <th className="px-6 py-4">Subject</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredComplaints.length > 0 ? filteredComplaints.map((c) => (
                    <tr key={c.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer group" onClick={() => { setSelectedComplaint(c); setIsReviewOpen(true); }}>
                      <td className="px-6 py-5">
                        <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{c.studentName}</p>
                        <p className="text-[10px] font-mono font-medium text-slate-400 uppercase tracking-widest">{c.studentId}</p>
                      </td>
                      <td className="px-6 py-5">
                        <p className="text-sm font-medium text-slate-600 dark:text-slate-400 line-clamp-1">{c.title}</p>
                        <p className="text-[9px] font-bold text-indigo-400 uppercase tracking-tighter mt-0.5">{c.date}</p>
                      </td>
                      <td className="px-6 py-5">
                        <span className={`px-3 py-1 rounded-lg text-[9px] font-bold uppercase tracking-widest ${
                          c.status === 'RESOLVED' ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600' : 
                          c.status === 'IN_PROGRESS' ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600' : 'bg-amber-50 dark:bg-amber-900/20 text-amber-600'
                        }`}>
                          {c.status?.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <div className="h-8 w-8 bg-slate-50 dark:bg-slate-800 text-slate-400 group-hover:bg-indigo-600 group-hover:text-white rounded-lg flex items-center justify-center transition-all ml-auto">
                          <ArrowUpRight size={16} />
                        </div>
                      </td>
                    </tr>
                  )) : (
                    <tr><td colSpan={4} className="px-6 py-20 text-center text-slate-400 text-sm">No correspondence found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Mobile Card View */}
            <div className="md:hidden space-y-4">
              {filteredComplaints.length > 0 ? filteredComplaints.map((c) => (
                <div 
                  key={c.id} 
                  onClick={() => { setSelectedComplaint(c); setIsReviewOpen(true); }}
                  className="bg-white dark:bg-slate-900 p-5 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm active:scale-[0.98] transition-all"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="shrink-0 h-10 w-10 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center font-bold text-sm uppercase">
                      {c.studentName.charAt(0)}
                    </div>
                    <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest ${
                      c.status === 'RESOLVED' ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600' : 
                      c.status === 'IN_PROGRESS' ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600' : 'bg-amber-50 dark:bg-amber-900/20 text-amber-600'
                    }`}>
                      {c.status}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 line-clamp-1 mb-1">{c.title}</h3>
                  <p className="text-xs font-medium text-slate-500 mb-4">{c.studentName} • {c.studentId}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{c.date}</span>
                    <div className="flex items-center gap-1 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase">
                      Review <ArrowUpRight size={14} />
                    </div>
                  </div>
                </div>
              )) : (
                <div className="py-20 text-center text-slate-400 text-sm">No correspondence found.</div>
              )}
            </div>
          </div>
        </div>
      </main>

      {isReviewOpen && (
        <ReviewLetter 
          isOpen={isReviewOpen} 
          complaint={selectedComplaint} 
          onClose={() => setIsReviewOpen(false)} 
          onUpdateStatus={handleUpdateStatus} 
        />
      )}
    </div>
  );
}