"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { 
  UserPlus, 
  ShieldPlus, 
  ChevronDown, 
  Check, 
  Loader2, 
  LogOut, 
  ShieldCheck,
  Edit2,
  Trash2,
  X,
  Search,
  Users,
  Shield
} from 'lucide-react';
import { supabase } from '@/utils/supabase';

const LEVELS = ["100L", "200L", "300L", "400L"];
const DEPARTMENTS = [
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

export default function MasterControl() {
  const router = useRouter();
  
  // State Management
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [activeTab, setActiveTab] = useState<'student' | 'admin'>('student');
  const [loading, setLoading] = useState(false);
  const [records, setRecords] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Dropdowns & Editing
  const [isLevelOpen, setIsLevelOpen] = useState(false);
  const [isDeptOpen, setIsDeptOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  // Form States
  const [studentData, setStudentData] = useState({
    name: '', matric: '', dept: '', level: '100L', email: '', dob: ''
  });

  const [adminData, setAdminData] = useState({
    name: '', // Added name for Admin
    email: '', 
    password: '', 
    department: ''
  });

  // Fetch Data based on active tab
  const fetchData = useCallback(async () => {
    const table = activeTab === 'student' ? 'students' : 'admins';
    const { data, error } = await supabase
      .from(table)
      .select('*')
      .order('created_at', { ascending: false });
    
    if (!error && data) setRecords(data);
  }, [activeTab]);

  useEffect(() => {
    const auth = sessionStorage.getItem('master_auth');
    if (auth !== 'true') {
      router.push('/admin/master-control/login');
    } else {
      setIsAuthorized(true);
      fetchData();
    }
  }, [router, fetchData]);

  const handleLogout = () => {
    sessionStorage.removeItem('master_auth');
    router.push('/admin/master-control/login');
  };

  // --- STUDENT ACTIONS ---
  const handleStudentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const payload = { 
      full_name: studentData.name, 
      matric_no: studentData.matric.toUpperCase().trim(), 
      department: studentData.dept,
      level: studentData.level,
      email: studentData.email,
      dob: studentData.dob 
    };

    const { error } = editingId 
      ? await supabase.from('students').update(payload).eq('id', editingId)
      : await supabase.from('students').insert([payload]);

    if (error) {
      alert("Error: " + error.message);
    } else {
      setStudentData({ name: '', matric: '', dept: '', level: '100L', email: '', dob: '' });
      setEditingId(null);
      fetchData();
    }
    setLoading(false);
  };

  // --- ADMIN ACTIONS ---
  const handleAdminSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const payload = { 
      full_name: adminData.name, // Added to fix the null value constraint error
      email: adminData.email, 
      password: adminData.password, 
      role: adminData.department 
    };

    const { error } = editingId
      ? await supabase.from('admins').update(payload).eq('id', editingId)
      : await supabase.from('admins').insert([payload]);

    if (error) {
      alert("Error: " + error.message);
    } else {
      setAdminData({ name: '', email: '', password: '', department: '' });
      setEditingId(null);
      fetchData();
    }
    setLoading(false);
  };

  const handleEdit = (item: any) => {
    setEditingId(item.id);
    if (activeTab === 'student') {
      setStudentData({
        name: item.full_name,
        matric: item.matric_no,
        dept: item.department,
        level: item.level,
        email: item.email,
        dob: item.dob
      });
    } else {
      setAdminData({
        name: item.full_name, // Added for admin edit
        email: item.email,
        password: item.password,
        department: item.role
      });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string) => {
    if (confirm("Permanently delete this record?")) {
      const table = activeTab === 'student' ? 'students' : 'admins';
      const { error } = await supabase.from(table).delete().eq('id', id);
      if (!error) fetchData();
    }
  };

  const filteredRecords = records.filter(r => {
    const search = searchQuery.toLowerCase();
    if (activeTab === 'student') {
      return r.full_name?.toLowerCase().includes(search) || r.matric_no?.toLowerCase().includes(search);
    }
    return r.email?.toLowerCase().includes(search) || r.role?.toLowerCase().includes(search) || r.full_name?.toLowerCase().includes(search);
  });

  if (!isAuthorized) return null;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors font-sans pb-20 text-slate-700 dark:text-slate-300">
      {/* Navbar */}
      <nav className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-8 py-4 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-xl text-white">
              <ShieldCheck size={22} />
            </div>
            <div>
              <h1 className="text-md font-semibold text-slate-900 dark:text-white leading-none">Master Registry</h1>
              <p className="text-[11px] text-slate-500 mt-1 font-medium italic">System Administrator Mode</p>
            </div>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 text-slate-500 hover:text-indigo-600 text-sm transition-colors font-medium">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto p-8">
        {/* Toggle Mode */}
        <div className="flex bg-slate-200 dark:bg-slate-900 p-1 rounded-2xl w-fit mb-10 mx-auto border border-slate-300 dark:border-slate-800">
          <button onClick={() => { setActiveTab('student'); setEditingId(null); }} className={`px-8 py-2.5 rounded-xl text-xs font-medium transition-all ${activeTab === 'student' ? 'bg-white dark:bg-indigo-600 text-indigo-600 dark:text-white shadow-sm' : 'text-slate-500'}`}>
            Student Enrollment
          </button>
          <button onClick={() => { setActiveTab('admin'); setEditingId(null); }} className={`px-8 py-2.5 rounded-xl text-xs font-medium transition-all ${activeTab === 'admin' ? 'bg-white dark:bg-indigo-600 text-indigo-600 dark:text-white shadow-sm' : 'text-slate-500'}`}>
            Admin Authorization
          </button>
        </div>

        {/* Form Section */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 mb-12 shadow-sm relative overflow-visible">
          {editingId && (
            <button onClick={() => { setEditingId(null); setStudentData({ name: '', matric: '', dept: '', level: '100L', email: '', dob: '' }); setAdminData({ name: '', email: '', password: '', department: '' }); }} className="absolute top-6 right-8 text-slate-400 hover:text-red-500 flex items-center gap-1 text-xs font-medium">
              <X size={14} /> Cancel Editing
            </button>
          )}

          {activeTab === 'student' ? (
            <form onSubmit={handleStudentSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2 flex items-center gap-3 mb-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <UserPlus size={20} className="text-indigo-600" />
                  <h3 className="text-sm font-semibold">{editingId ? "Edit Student Details" : "Enroll New Student"}</h3>
              </div>
              
              <div className="space-y-1">
                <label className="text-xs text-slate-500 ml-1 font-medium">Full Name</label>
                <input required value={studentData.name} onChange={(e) => setStudentData({...studentData, name: e.target.value})} type="text" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none focus:border-indigo-500 transition-all" placeholder="Enter full name" />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-500 ml-1 font-medium">Matric Number</label>
                <input required value={studentData.matric} onChange={(e) => setStudentData({...studentData, matric: e.target.value})} type="text" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none focus:border-indigo-500 transition-all font-mono" placeholder="MIUSTD..." />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-500 ml-1 font-medium">Department</label>
                <input required value={studentData.dept} onChange={(e) => setStudentData({...studentData, dept: e.target.value})} type="text" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none focus:border-indigo-500 transition-all" placeholder="e.g. Software Engineering" />
              </div>

              <div className="space-y-1 relative">
                <label className="text-xs text-slate-500 ml-1 font-medium">Level</label>
                <button type="button" onClick={() => setIsLevelOpen(!isLevelOpen)} className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl text-sm flex items-center justify-between hover:border-indigo-500 transition-all">
                  <span className="font-medium">{studentData.level}</span>
                  <ChevronDown size={16} className={`transition-transform ${isLevelOpen ? 'rotate-180' : ''}`} />
                </button>
                {isLevelOpen && (
                  <div className="absolute z-50 w-full mt-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl overflow-hidden">
                    {LEVELS.map((lvl) => (
                      <button key={lvl} type="button" onClick={() => { setStudentData({...studentData, level: lvl}); setIsLevelOpen(false); }} className="w-full px-5 py-3 text-left text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-800/50 flex items-center justify-between transition-colors">
                        {lvl} {studentData.level === lvl && <Check size={14} className="text-indigo-600" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-500 ml-1 font-medium">Student Email</label>
                <input required value={studentData.email} onChange={(e) => setStudentData({...studentData, email: e.target.value})} type="email" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none focus:border-indigo-500 transition-all" placeholder="student@miu.edu.ng" />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-500 ml-1 font-medium">Date of Birth</label>
                <input required value={studentData.dob} onChange={(e) => setStudentData({...studentData, dob: e.target.value})} type="date" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none focus:border-indigo-500 transition-all font-medium" />
              </div>

              <button disabled={loading} className="md:col-span-2 w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-4 rounded-xl transition-all text-sm mt-4 flex items-center justify-center gap-3 disabled:bg-slate-400">
                {loading ? <Loader2 size={18} className="animate-spin" /> : editingId ? "Update Record" : "Enroll Student"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleAdminSubmit} className="space-y-6">
              <div className="flex items-center gap-3 mb-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <ShieldPlus size={20} className="text-indigo-600" />
                  <h3 className="text-sm font-semibold">{editingId ? "Edit Admin Account" : "Authorize New Admin"}</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-xs text-slate-500 ml-1 font-medium">Full Name</label>
                  <input required value={adminData.name} onChange={(e) => setAdminData({...adminData, name: e.target.value})} type="text" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none focus:border-indigo-500 transition-all" placeholder="Staff Full Name" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-slate-500 ml-1 font-medium">Staff Email</label>
                  <input required value={adminData.email} onChange={(e) => setAdminData({...adminData, email: e.target.value})} type="email" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none focus:border-indigo-500 transition-all" placeholder="staff@miu.edu.ng" />
                </div>
                <div className="space-y-1 relative">
                  <label className="text-xs text-slate-500 ml-1 font-medium">Assigned Unit</label>
                  <button type="button" onClick={() => setIsDeptOpen(!isDeptOpen)} className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl text-sm flex items-center justify-between hover:border-indigo-500 transition-all">
                    <span className="font-medium truncate">{adminData.department || "Select Unit"}</span>
                    <ChevronDown size={16} className={`transition-transform ${isDeptOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isDeptOpen && (
                    <div className="absolute z-50 w-full mt-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl overflow-y-auto max-h-60 transition-all">
                      {DEPARTMENTS.map((dept) => (
                        <button key={dept} type="button" onClick={() => { setAdminData({...adminData, department: dept}); setIsDeptOpen(false); }} className="w-full px-5 py-3 text-left text-xs hover:bg-slate-50 dark:hover:bg-slate-800/50 flex items-center justify-between transition-colors font-medium">
                          {dept} {adminData.department === dept && <Check size={14} className="text-indigo-600" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-slate-500 ml-1 font-medium">Password</label>
                  <input required value={adminData.password} onChange={(e) => setAdminData({...adminData, password: e.target.value})} type="password" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none focus:border-indigo-500 transition-all" placeholder="Create staff password" />
                </div>
              </div>
              <button disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-4 rounded-xl transition-all text-sm mt-4 flex items-center justify-center gap-3 disabled:bg-slate-400">
                {loading ? <Loader2 size={18} className="animate-spin" /> : editingId ? "Update Account" : "Authorize Admin"}
              </button>
            </form>
          )}
        </div>

        {/* Data Table Section */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
               <div className="h-10 w-10 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex items-center justify-center shadow-sm">
                  {activeTab === 'student' ? <Users size={18} className="text-indigo-600" /> : <Shield size={18} className="text-indigo-600" />}
               </div>
               <div>
                  <h2 className="text-md font-semibold dark:text-white">Registered {activeTab === 'student' ? 'Students' : 'Admins'}</h2>
                  <p className="text-[10px] text-slate-500 font-medium tracking-wide italic">Manage and review active directory records</p>
               </div>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
              <input 
                type="text" 
                placeholder={`Filter ${activeTab}s...`} 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs outline-none focus:border-indigo-500 w-full md:w-64 transition-all"
              />
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/50 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800">
                    <th className="px-6 py-4">{activeTab === 'student' ? 'Student Name' : 'Admin Name & Email'}</th>
                    <th className="px-6 py-4">{activeTab === 'student' ? 'Matric No' : 'Assigned Unit'}</th>
                    {activeTab === 'student' && <th className="px-6 py-4">Level</th>}
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                  {filteredRecords.length > 0 ? filteredRecords.map((item) => (
                    <tr key={item.id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-slate-200">
                        {activeTab === 'student' ? item.full_name : (
                          <div>
                            <p>{item.full_name}</p>
                            <p className="text-[10px] text-slate-500 font-normal">{item.email}</p>
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 text-xs font-mono text-indigo-600 dark:text-indigo-400">
                        {activeTab === 'student' ? item.matric_no : item.role}
                      </td>
                      {activeTab === 'student' && (
                        <td className="px-6 py-4">
                           <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded-md text-[9px] font-bold">{item.level}</span>
                        </td>
                      )}
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => handleEdit(item)} className="p-2 text-slate-400 hover:text-indigo-600 transition-colors" title="Edit">
                            <Edit2 size={15} />
                          </button>
                          <button onClick={() => handleDelete(item.id)} className="p-2 text-slate-400 hover:text-red-500 transition-colors" title="Delete">
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan={5} className="px-6 py-10 text-center text-slate-400 text-xs italic font-medium">No records found matching your search.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}