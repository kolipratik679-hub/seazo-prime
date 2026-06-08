'use client';

import React from 'react';
import { useSeazoStore } from '@/store/seazoStore';
import { UserCheck, ShieldCheck, Mail, Phone, CircleDot } from 'lucide-react';

export default function AdminUsersPage() {
  const { activeUserRole } = useSeazoStore();

  // Mock staff users list
  const staffUsers = [
    { id: 'u-1', name: 'Pratik Admin', role: 'Admin', phone: '9876543210', email: 'pratik@seazo.in', status: 'Online', lastActive: 'Active Now' },
    { id: 'u-2', name: 'Amit Manager', role: 'Manager', phone: '9920123456', email: 'amit@seazo.in', status: 'Online', lastActive: '5 mins ago' },
    { id: 'u-3', name: 'Rahul Delivery', role: 'Delivery Boy', phone: '9009887766', email: 'rahul.delivery@seazo.in', status: 'On Job', lastActive: 'Active Now' },
    { id: 'u-4', name: 'Suhail Swift', role: 'Delivery Boy', phone: '9111223344', email: 'suhail@seazo.in', status: 'Offline', lastActive: 'Yesterday' }
  ];

  return (
    <div className="space-y-6">
      
      {/* Title Header */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800">
        <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider flex items-center gap-1.5 mb-2">
          <UserCheck className="h-4 w-4 text-teal-600" />
          Staff User & Partner Directory
        </h3>
        <p className="text-xs text-slate-450 leading-relaxed">
          Manage system administrators, local warehouse managers, and logistics fleet accounts. Change access tokens, map delivery boy regions, and review active sessions.
        </p>
      </div>

      {/* Users grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {staffUsers.map((u) => (
          <div
            key={u.id}
            className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800 flex flex-col justify-between gap-4"
          >
            <div>
              {/* Profile Avatar & Status indicator */}
              <div className="flex items-center justify-between">
                <div className="h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-800 text-teal-650 flex items-center justify-center font-bold text-sm">
                  {u.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div className="flex items-center gap-1 text-[9px] font-black uppercase text-slate-400">
                  <CircleDot className={`h-2.5 w-2.5 ${
                    u.status === 'Online' || u.status === 'On Job' ? 'text-teal-650 fill-teal-650' : 'text-slate-300'
                  }`} />
                  <span>{u.status}</span>
                </div>
              </div>

              {/* Name and Role */}
              <div className="mt-3">
                <span className="font-extrabold text-sm text-slate-800 dark:text-slate-200 block">{u.name}</span>
                <span className="text-[10px] text-teal-600 dark:text-teal-400 font-bold bg-teal-50 dark:bg-teal-950/40 px-2 py-0.5 rounded-full inline-block mt-1">
                  {u.role}
                </span>
              </div>

              {/* Contacts */}
              <div className="mt-4 space-y-2 text-[10px] text-slate-500 border-t pt-3 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-slate-400" />
                  <span className="truncate">{u.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-slate-400" />
                  <span>+91 {u.phone}</span>
                </div>
              </div>
            </div>

            {/* Footer last active */}
            <div className="text-[9px] text-slate-400 text-center border-t border-slate-50 pt-2 dark:border-slate-850">
              Last Active: {u.lastActive}
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
