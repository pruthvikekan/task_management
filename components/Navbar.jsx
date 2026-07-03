'use client';

import React, { useState } from 'react';
import { Menu, LogOut, User, CheckSquare } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from './Button';
import { cn } from '@/utils/helpers';

/**
 * Top Navbar Component
 * @param {object} props
 * @param {function} props.onToggleSidebar - Handler to toggle sidebar drawer on mobile
 */
export function Navbar({ onToggleSidebar }) {
  const { user, logout } = useAuth();
  const [showConfirmLogout, setShowConfirmLogout] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-950/75 backdrop-blur-md px-6 py-4">
      <div className="flex items-center justify-between">
        
        {/* Mobile Hamburger & Logo */}
        <div className="flex items-center gap-3">
          <button 
            onClick={onToggleSidebar}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden transition-colors"
            aria-label="Toggle navigation drawer"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="flex items-center gap-2 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600">
              <CheckSquare className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-white text-lg tracking-wider">TaskManager</span>
          </div>
        </div>

        {/* Desktop Title Placeholder */}
        <div className="hidden lg:block">
          <h2 className="text-xl font-bold text-white tracking-wide">Daily Task Management</h2>
        </div>

        {/* User profile dropdown/logout */}
        {user && (
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 rounded-xl bg-slate-900 border border-slate-800 px-3 py-1.5">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-400">
                <User className="w-3.5 h-3.5" />
              </div>
              <span className="text-sm font-medium text-slate-200">{user.name}</span>
            </div>

            <div className="relative">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setShowConfirmLogout(!showConfirmLogout)}
                className={cn(
                  "text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all",
                  showConfirmLogout ? "bg-rose-500/10 text-rose-400" : ""
                )}
                icon={LogOut}
              >
                <span className="hidden sm:inline">Logout</span>
              </Button>

              {showConfirmLogout && (
                <>
                  {/* Backdrop Click-Away Mask */}
                  <div 
                    className="fixed inset-0 z-40 bg-transparent"
                    onClick={() => setShowConfirmLogout(false)}
                  />
                  
                  {/* Popover Bubble */}
                  <div className="absolute right-0 mt-2.5 z-50 w-44 rounded-xl bg-slate-900 border border-slate-800 shadow-2xl p-3 animate-fade-in text-center">
                    <p className="text-xs font-bold text-slate-300 mb-2">Log out of account?</p>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setShowConfirmLogout(false)}
                        className="flex-1 rounded-lg bg-slate-800 hover:bg-slate-700 py-1.5 text-xs font-semibold text-slate-300 transition-colors cursor-pointer"
                      >
                        No
                      </button>
                      <button
                        onClick={logout}
                        className="flex-1 rounded-lg bg-rose-600 hover:bg-rose-500 py-1.5 text-xs font-semibold text-white transition-colors shadow-md shadow-rose-600/20 cursor-pointer"
                      >
                        Yes
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

      </div>
    </header>
  );
}

export default Navbar;
