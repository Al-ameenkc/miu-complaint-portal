"use client";

import React from 'react';
import { TrendingUp, Users, FileText, CheckCircle, ArrowUp, ArrowDown } from 'lucide-react';

export default function ReportsAnalytics() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white uppercase tracking-tighter">System Performance</h2>
        <p className="text-sm text-slate-500">Global analytics across all departments.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Complaints', val: '1,284', change: '+12%', up: true, icon: <FileText /> },
          { label: 'Resolution Rate', val: '94.2%', change: '+5%', up: true, icon: <CheckCircle /> },
          { label: 'Active Students', val: '3,150', change: '+2%', up: true, icon: <Users /> },
          { label: 'Avg. Response', val: '18h', change: '-4h', up: true, icon: <TrendingUp /> },
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex justify-between items-start">
                <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 rounded-lg">{stat.icon}</div>
                <div className={`flex items-center gap-1 text-[10px] font-bold ${stat.up ? 'text-emerald-500' : 'text-red-500'}`}>
                    {stat.up ? <ArrowUp size={10} /> : <ArrowDown size={10} />}
                    {stat.change}
                </div>
            </div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-4">{stat.label}</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{stat.val}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Busy Departments Mock Chart */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-6">Complaints by Department</h4>
            <div className="space-y-4">
                {[
                    { name: 'Hostel & Welfare', percent: 85, color: 'bg-red-500' },
                    { name: 'Academic & Exams', percent: 65, color: 'bg-indigo-500' },
                    { name: 'Bursary & Finance', percent: 45, color: 'bg-emerald-500' },
                    { name: 'ICT & Portal', percent: 30, color: 'bg-amber-500' },
                ].map((dept) => (
                    <div key={dept.name} className="space-y-1.5">
                        <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
                            <span>{dept.name}</span>
                            <span>{dept.percent}%</span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div className={`h-full ${dept.color}`} style={{ width: `${dept.percent}%` }}></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Status Distribution */}
        <div className="bg-slate-900 p-8 rounded-3xl shadow-xl flex flex-col justify-center">
            <div className="flex items-center gap-4 mb-8">
                <div className="h-12 w-12 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin"></div>
                <div>
                    <h4 className="text-white font-bold">Real-time Load</h4>
                    <p className="text-slate-400 text-xs font-medium">System is currently processing 14 letters.</p>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                    <p className="text-[10px] font-bold text-slate-500 uppercase">Critical Issues</p>
                    <p className="text-xl font-bold text-red-400">03</p>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                    <p className="text-[10px] font-bold text-slate-500 uppercase">Avg Satisfaction</p>
                    <p className="text-xl font-bold text-emerald-400">98%</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}