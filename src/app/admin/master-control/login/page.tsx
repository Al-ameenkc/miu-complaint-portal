"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, ArrowRight, Loader2, Shield } from 'lucide-react';
import { verifyMasterKey } from './actions';

export default function MasterControlLogin() {
  const [passkey, setPasskey] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(false);

    const result = await verifyMasterKey(passkey);

    if (result.success) {
      sessionStorage.setItem('master_auth', 'true');
      router.push('/admin/master-control');
    } else {
      setError(true);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 font-sans text-slate-300">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <div className="h-16 w-16 bg-indigo-500/10 text-indigo-400 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-indigo-500/20">
            <Shield size={32} />
          </div>
          <h1 className="text-2xl font-semibold text-white tracking-tight">Master Registry</h1>
          <p className="text-slate-500 text-sm mt-2">Secure administrative access only</p>
        </div>

        <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-3xl backdrop-blur-md">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs text-slate-500 ml-1">Access Passkey</label>
              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-indigo-400 transition-colors" size={18} />
                <input 
                  type="password"
                  required
                  value={passkey}
                  onChange={(e) => {setPasskey(e.target.value); setError(false);}}
                  placeholder="Enter secure key"
                  className={`w-full pl-12 pr-6 py-4 bg-slate-950 border ${error ? 'border-red-500/50' : 'border-slate-800'} rounded-xl text-white outline-none focus:border-indigo-500/50 transition-all font-mono text-sm`}
                />
              </div>
            </div>
            
            {error && (
              <p className="text-red-400 text-xs text-center animate-pulse">Invalid authentication key provided</p>
            )}

            <button 
              disabled={isLoading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 text-white font-medium py-4 rounded-xl flex items-center justify-center gap-3 transition-all text-sm active:scale-95"
            >
              {isLoading ? <Loader2 className="animate-spin" size={18} /> : <>Authorize Access <ArrowRight size={18} /></>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}