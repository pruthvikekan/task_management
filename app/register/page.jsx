'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, Lock, User, CheckSquare } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { registerSchema } from '@/utils/validators';
import { Button } from '@/components/Button';
import { toast } from 'react-hot-toast';

export default function RegisterPage() {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    const formData = { name, email, password };

    // 1. Zod validation on client
    const validation = registerSchema.safeParse(formData);
    if (!validation.success) {
      const formattedErrors = {};
      validation.error.errors.forEach((err) => {
        const path = err.path[0];
        formattedErrors[path] = err.message;
      });
      setErrors(formattedErrors);
      setLoading(false);
      return;
    }

    try {
      // 2. Trigger Register Action
      await register(name, email, password);
      toast.success('Registration successful! Welcome to TaskFlow.');
    } catch (err) {
      console.error(err);
      setErrors({ form: err.message || 'Registration failed. Email might be in use.' });
      toast.error(err.message || 'Registration failed');
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center p-4 bg-[#0b0f19] overflow-hidden">
      {/* Background ambient glowing rings */}
      <div className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-violet-500/10 rounded-full blur-[80px] pointer-events-none translate-x-1/2 translate-y-1/2" />

      {/* Main card panel */}
      <div className="w-full max-w-md z-10 animate-fade-in">
        {/* Brand logo top header */}
        <div className="flex flex-col items-center mb-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 shadow-lg shadow-indigo-600/30 mb-3">
            <CheckSquare className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-wider">Create an Account</h1>
          <p className="text-sm text-slate-400 mt-1.5">Join TaskFlow to start managing your daily task flow</p>
        </div>

        {/* Card Content container */}
        <div className="glass-card rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {errors.form && (
              <div className="rounded-xl bg-rose-500/10 border border-rose-500/20 p-3 text-xs text-rose-400 text-center font-medium">
                {errors.form}
              </div>
            )}

            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Full Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full input-field input-field-icon text-sm"
                  disabled={loading}
                />
                <User className="absolute left-4 top-3.5 w-4 h-4 text-slate-500" />
              </div>
              {errors.name && (
                <p className="text-xs text-rose-400 mt-1.5 font-medium">{errors.name}</p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full input-field input-field-icon text-sm"
                  disabled={loading}
                />
                <Mail className="absolute left-4 top-3.5 w-4 h-4 text-slate-500" />
              </div>
              {errors.email && (
                <p className="text-xs text-rose-400 mt-1.5 font-medium">{errors.email}</p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full input-field input-field-icon text-sm"
                  disabled={loading}
                />
                <Lock className="absolute left-4 top-3.5 w-4 h-4 text-slate-500" />
              </div>
              {errors.password && (
                <p className="text-xs text-rose-400 mt-1.5 font-medium">{errors.password}</p>
              )}
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              variant="primary"
              className="w-full justify-center py-3 text-sm font-bold tracking-wider uppercase"
              loading={loading}
            >
              Sign Up
            </Button>
          </form>

          {/* Footer Login helper link */}
          <div className="text-center mt-6 pt-6 border-t border-slate-800/40 text-xs">
            <span className="text-slate-500 font-medium">Already have an account? </span>
            <Link 
              href="/login" 
              className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors duration-150 ml-1"
            >
              Sign in instead
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
