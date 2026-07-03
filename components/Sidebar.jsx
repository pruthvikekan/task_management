'use client';

import React from 'react';
import { X, CheckSquare, ListTodo, CheckCircle2, Clock, AlertTriangle, Plus } from 'lucide-react';
import { cn } from '@/utils/helpers';
import { Button } from './Button';

/**
 * Sidebar Panel Component
 * Displays statistics summaries and triggers the task creator modal.
 */
export function Sidebar({
  stats = { total: 0, completed: 0, pending: 0, highPriority: 0 },
  onCreateTaskClick,
  isOpen,
  onClose
}) {
  return (
    <>
      {/* Mobile Drawer Overlay Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-45 bg-slate-950/60 backdrop-blur-xs lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside 
        className={cn(
          "fixed top-0 bottom-0 left-0 z-48 flex w-72 flex-col border-r border-slate-800 bg-slate-950/80 backdrop-blur-md px-6 py-6 transition-transform duration-300 lg:translate-x-0 lg:static lg:h-screen",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Sidebar Header / Brand */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 shadow-md shadow-indigo-600/30">
              <CheckSquare className="w-6 h-6 text-white" />
            </div>
            <span className="font-extrabold text-white text-xl tracking-wider">TaskFlow</span>
          </div>
          
          {/* Mobile close button */}
          <button 
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
            aria-label="Close sidebar panel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action Button: Create Task */}
        <div className="mb-8">
          <Button 
            className="w-full justify-center" 
            variant="primary"
            icon={Plus}
            onClick={onCreateTaskClick}
          >
            Create New Task
          </Button>
        </div>

        {/* Statistics Block */}
        <div className="flex-1 space-y-4 overflow-y-auto pr-1">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">
            Statistics Dashboard
          </h3>

          {/* Total Tasks Stats Card */}
          <div className="group relative overflow-hidden rounded-2xl bg-slate-900/60 p-4 border border-slate-800 hover:border-slate-700/80 transition-all">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 text-slate-300 group-hover:bg-slate-700/50 transition-colors">
                <ListTodo className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium">Total Tasks</p>
                <p className="text-xl font-bold text-white mt-0.5">{stats.total}</p>
              </div>
            </div>
          </div>

          {/* Completed Stats Card */}
          <div className="group relative overflow-hidden rounded-2xl bg-emerald-950/10 p-4 border border-emerald-900/20 hover:border-emerald-500/30 transition-all">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-emerald-400 font-medium">Completed</p>
                <p className="text-xl font-bold text-white mt-0.5">{stats.completed}</p>
              </div>
            </div>
          </div>

          {/* Pending Stats Card */}
          <div className="group relative overflow-hidden rounded-2xl bg-indigo-950/10 p-4 border border-indigo-900/20 hover:border-indigo-500/30 transition-all">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-indigo-400 font-medium">Pending</p>
                <p className="text-xl font-bold text-white mt-0.5">{stats.pending}</p>
              </div>
            </div>
          </div>

          {/* High Priority Stats Card */}
          <div className="group relative overflow-hidden rounded-2xl bg-rose-950/10 p-4 border border-rose-900/20 hover:border-rose-500/30 transition-all">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/10 text-rose-400">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-rose-400 font-medium">High Priority</p>
                <p className="text-xl font-bold text-white mt-0.5">{stats.highPriority}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="mt-auto border-t border-slate-800/60 pt-4 text-center">
          <p className="text-xs text-slate-500 font-medium">TaskFlow Platform v1.0</p>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
