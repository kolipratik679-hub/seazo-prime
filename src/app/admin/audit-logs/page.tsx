'use client';

import React from 'react';
import { useSeazoStore } from '@/store/seazoStore';
import { History, ShieldAlert } from 'lucide-react';

export default function AdminAuditLogsPage() {
  const { auditLogs } = useSeazoStore();

  return (
    <div className="space-y-6">
      
      {/* Header details */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800">
        <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider flex items-center gap-1.5 mb-2">
          <History className="h-4 w-4 text-teal-650" />
          Security Audit Trails Log
        </h3>
        <p className="text-xs text-slate-455">
          Review system-wide actions performed by staff members, catalog updates, price modifications, driver assignments, and automated triggers.
        </p>
      </div>

      {/* Logs Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 dark:bg-slate-800/50 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-4 px-6">Timestamp</th>
                <th className="py-4 px-3">System User</th>
                <th className="py-4 px-3">Staff Role</th>
                <th className="py-4 px-3">Performed Action</th>
                <th className="py-4 px-6">Transaction Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {auditLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                  {/* Time */}
                  <td className="py-4 px-6 text-slate-500 font-mono">
                    {log.timestamp}
                  </td>
                  
                  {/* User */}
                  <td className="py-4 px-3 font-bold text-slate-800 dark:text-slate-200">
                    {log.user}
                  </td>

                  {/* Role */}
                  <td className="py-4 px-3">
                    <span className={`inline-block rounded-full px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider ${
                      log.role === 'Admin'
                        ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400'
                        : log.role === 'Manager'
                        ? 'bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400'
                        : 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400'
                    }`}>
                      {log.role}
                    </span>
                  </td>

                  {/* Action */}
                  <td className="py-4 px-3 font-black text-slate-900 dark:text-slate-100">
                    {log.action}
                  </td>

                  {/* Details */}
                  <td className="py-4 px-6 text-slate-500 dark:text-slate-400 leading-normal max-w-sm truncate" title={log.details}>
                    {log.details}
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
