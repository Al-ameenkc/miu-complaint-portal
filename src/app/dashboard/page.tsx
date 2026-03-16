"use client";

import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  LayoutDashboard, 
  FileText, 
  LogOut,
  User as UserIcon,
  Moon,
  Sun,
  Bell,
  MessageSquare,
  X
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';

import MyComplaints from '@/components/dashboard/MyComplaints';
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
}

export default function StudentDashboard() {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  
  const [complaints, setComplaints] = useState<Complaint[]>([
    { 
      id: '1', 
      title: 'Missing Grade in CSC 401', 
      category: 'Academic', 
      status: 'PENDING', 
      date: '10 Mar 2026',
      body: "I am writing to formally complain about my missing grade for CSC 401..." 
    },
    { 
      id: '2', 
      title: 'Faulty AC in Hostel Block B', 
      category: 'Hostel/Accommodation', 
      status: 'IN_PROGRESS', 
      date: '08 Mar 2026',
      body: "The air conditioning unit in Room 302, Block B has been non-functional...",
      feedback: "Maintenance team has been dispatched."
    },
  ]);

  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);

  useEffect(() => setMounted(true), []);

  const handleLogout = () => router.push('/login');

  const handleUpsertComplaint = (data: { title: string, category: string, body: string, isDraft: boolean }) => {
    if (selectedComplaint && selectedComplaint.status === 'DRAFT') {
      // Update existing draft
      setComplaints(prev => prev.map(c => c.id === selectedComplaint.id ? {
        ...c,
        title: data.title,
        category: data.category,
        body: data.body,
        status: data.isDraft ? 'DRAFT' : 'PENDING'
      } : c));
    } else {
      // Create new
      const newEntry: Complaint = {
        id: Math.random().toString(36).substr(2, 9),
        title: data.title,
        category: data.category,
        body: data.body,
        status: data.isDraft ? 'DRAFT' : 'PENDING',
        date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
      };
      setComplaints([newEntry, ...complaints]);
    }
    setIsModalOpen(false);
    setSelectedComplaint(null);
  };

  const notifications = complaints.filter(c => c.feedback);

  if (!mounted) return null;

  const stats = {
    total: complaints.length,
    pending: complaints.filter(c => c.status === 'PENDING' || c.status === 'IN_PROGRESS').length,
    resolved: complaints.filter(c => c.status === 'RESOLVED').length
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'complaints': 
        return <MyComplaints 
                  complaints={complaints} 
                  onView={(c) => { setSelectedComplaint(c); setIsModalOpen(true); }} 
                />;
      case 'profile': 
        return <Profile />;
      default:
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Dashboard</h2>
                <p className="text-slate-500 dark:text-slate-400 mt-1">Manage and track your institutional complaints.</p>
              </div>
              <button 
                onClick={() => { setSelectedComplaint(null); setIsModalOpen(true); }}
                className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold shadow-md transition-all active:scale-95"
              >
                <Plus size={20} /> Lodge New Complaint
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Total Complaints', val: stats.total, icon: <FileText size={24} />, bg: 'bg-blue-50 dark:bg-blue-900/20', text: 'text-blue-600 dark:text-blue-400' },
                { label: 'Pending Review', val: stats.pending, icon: <Clock size={24} />, bg: 'bg-amber-50 dark:bg-amber-900/20', text: 'text-amber-600 dark:text-amber-400' },
                { label: 'Resolved Cases', val: stats.resolved, icon: <CheckCircle2 size={24} />, bg: 'bg-emerald-50 dark:bg-emerald-900/20', text: 'text-emerald-600 dark:text-emerald-400' },
              ].map((stat, i) => (
                <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
                  <div className={`h-12 w-12 ${stat.bg} ${stat.text} rounded-xl flex items-center justify-center mb-4`}>{stat.icon}</div>
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{stat.label}</p>
                  <p className="text-3xl font-bold text-slate-900 dark:text-white">{stat.val < 10 ? `0${stat.val}` : stat.val}</p>
                </div>
              ))}
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-colors">
              <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 flex items-center justify-between">
                <h3 className="font-bold text-slate-800 dark:text-slate-200">Recent Complaints</h3>
                <button onClick={() => setActiveTab('complaints')} className="text-indigo-600 dark:text-indigo-400 text-sm font-semibold hover:underline">View All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="text-slate-400 dark:text-slate-500 text-xs uppercase tracking-wider border-b border-slate-100 dark:border-slate-800">
                      <th className="px-6 py-4 font-semibold">Subject</th>
                      <th className="px-6 py-4 font-semibold">Category</th>
                      <th className="px-6 py-4 font-semibold">Status</th>
                      <th className="px-6 py-4 font-semibold">Date Submitted</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {complaints.slice(0, 5).map((item) => (
                      <tr 
                        key={item.id} 
                        onClick={() => { setSelectedComplaint(item); setIsModalOpen(true); }}
                        className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group cursor-pointer"
                      >
                        <td className="px-6 py-4">
                          <p className="text-slate-900 dark:text-slate-100 font-medium group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{item.title}</p>
                          <p className="text-xs text-slate-400 dark:text-slate-500">ID: CMP-{item.id.slice(0,3)}</p>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{item.category}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                            item.status === 'RESOLVED' ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' :
                            item.status === 'IN_PROGRESS' ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' :
                            item.status === 'DRAFT' ? 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400' :
                            'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                          }`}>{item.status.replace('_', ' ')}</span>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-400">{item.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-50 dark:bg-slate-950 overflow-hidden transition-colors duration-300">
      <aside className="hidden md:flex w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex-col shrink-0">
        <div className="p-6">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-xl">
            <div className="bg-indigo-600 p-1 rounded text-white"><AlertCircle size={20} /></div>
            MIU Support
          </div>
        </div>
        <nav className="flex-1 px-4 space-y-1">
          <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition text-left ${activeTab === 'dashboard' ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20 shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
            <LayoutDashboard size={20} /> Dashboard
          </button>
          <button onClick={() => setActiveTab('complaints')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition text-left ${activeTab === 'complaints' ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20 shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
            <FileText size={20} /> My Complaints
          </button>
          <button onClick={() => setActiveTab('profile')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition text-left ${activeTab === 'profile' ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20 shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
            <UserIcon size={20} /> Profile
          </button>
        </nav>
        <div className="p-4 border-t border-slate-100 dark:border-slate-800">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl font-medium transition text-left"><LogOut size={20} /> Logout</button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shrink-0 relative z-40">
          <div className="flex items-center justify-between px-8 py-4">
            <h1 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Student Portal</h1>
            <div className="flex items-center gap-4">
              <div className="relative">
                <button 
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="p-2 relative rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:ring-2 ring-indigo-500 transition-all"
                >
                  <Bell size={20} />
                  {notifications.length > 0 && (
                    <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
                  )}
                </button>
                {showNotifications && (
                  <div className="absolute right-0 mt-3 w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl rounded-2xl overflow-hidden animate-in fade-in slide-in-from-top-2">
                    <div className="p-4 border-b border-slate-100 dark:border-slate-800 font-bold text-sm">Feedback & Notifications</div>
                    <div className="max-h-64 overflow-y-auto">
                      {notifications.length > 0 ? notifications.map(n => (
                        <div key={n.id} className="p-4 border-b border-slate-50 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                          <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase">{n.title}</p>
                          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{n.feedback}</p>
                        </div>
                      )) : <div className="p-8 text-center text-xs text-slate-400">No new feedback</div>}
                    </div>
                  </div>
                )}
              </div>
              <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:ring-2 ring-indigo-500 transition-all">
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <div className="flex items-center gap-3 text-right">
                <div className="hidden sm:block">
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-none">Hello, Kachalla!</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">MIUSTD2022532</p>
                </div>
                <div className="h-10 w-10 bg-indigo-100 dark:bg-indigo-900/40 rounded-full flex items-center justify-center text-indigo-700 dark:text-indigo-300 font-bold border border-indigo-200 dark:border-indigo-800">K</div>
              </div>
            </div>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">{renderContent()}</div>
        </div>
      </main>

      <LodgeComplaint 
        isOpen={isModalOpen} 
        onClose={() => { setIsModalOpen(false); setSelectedComplaint(null); }} 
        onSubmit={handleUpsertComplaint}
        initialData={selectedComplaint}
        isReadOnly={selectedComplaint ? selectedComplaint.status !== 'DRAFT' : false}
      />
    </div>
  );
}