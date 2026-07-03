'use client';

import React, { useState, useEffect } from 'react';
import { taskSchema } from '@/utils/validators';
import { formatInputDate } from '@/utils/helpers';
import { Button } from './Button';

/**
 * Task Form Component
 * Renders inputs to create or update a task, handles Zod validation and loading states.
 */
export function TaskForm({
  onSubmit,
  initialData = null,
  onClose
}) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('PENDING');
  const [priority, setPriority] = useState('MEDIUM');
  const [dueDate, setDueDate] = useState('');
  
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // Load initialData when form is in edit mode
  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '');
      setDescription(initialData.description || '');
      setStatus(initialData.status || 'PENDING');
      setPriority(initialData.priority || 'MEDIUM');
      setDueDate(formatInputDate(initialData.dueDate) || '');
    } else {
      // Reset to defaults
      setTitle('');
      setDescription('');
      setStatus('PENDING');
      setPriority('MEDIUM');
      setDueDate('');
    }
    setErrors({});
  }, [initialData]);

  // Form submission handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSubmitting(true);

    const formData = {
      title,
      description: description || null,
      status,
      priority,
      dueDate: dueDate || null
    };

    // 1. Client-side Zod validation
    const validation = taskSchema.safeParse(formData);
    if (!validation.success) {
      const formattedErrors = {};
      validation.error.errors.forEach((err) => {
        const path = err.path[0];
        formattedErrors[path] = err.message;
      });
      setErrors(formattedErrors);
      setSubmitting(false);
      return;
    }

    try {
      // 2. Submit validated payload to parent handler
      await onSubmit(formData);
      onClose();
    } catch (err) {
      console.error('TaskForm Submit Error:', err);
      setErrors({ form: err.message || 'An error occurred while saving the task.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {errors.form && (
        <div className="rounded-xl bg-rose-500/10 border border-rose-500/20 p-3 text-sm text-rose-400">
          {errors.form}
        </div>
      )}

      {/* Title Input */}
      <div>
        <label htmlFor="task-title" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
          Task Title <span className="text-rose-500">*</span>
        </label>
        <input
          type="text"
          id="task-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Implement User Authentication"
          className="w-full input-field text-sm"
          maxLength={100}
        />
        {errors.title && (
          <p className="text-xs text-rose-400 mt-1.5 font-medium">{errors.title}</p>
        )}
      </div>

      {/* Description Input */}
      <div>
        <label htmlFor="task-description" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
          Description
        </label>
        <textarea
          id="task-description"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="e.g. Set up Prisma schema, write middleware, and build API endpoints..."
          className="w-full input-field text-sm resize-none"
          maxLength={500}
        />
        {errors.description && (
          <p className="text-xs text-rose-400 mt-1.5 font-medium">{errors.description}</p>
        )}
      </div>

      {/* Grid: Priority, Status, Due Date */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Priority Select */}
        <div>
          <label htmlFor="task-priority" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Priority
          </label>
          <select
            id="task-priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full input-field text-sm bg-slate-900"
          >
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
          {errors.priority && (
            <p className="text-xs text-rose-400 mt-1.5 font-medium">{errors.priority}</p>
          )}
        </div>

        {/* Status Select */}
        <div>
          <label htmlFor="task-status" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Status
          </label>
          <select
            id="task-status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full input-field text-sm bg-slate-900"
          >
            <option value="PENDING">Pending</option>
            <option value="COMPLETED">Completed</option>
          </select>
          {errors.status && (
            <p className="text-xs text-rose-400 mt-1.5 font-medium">{errors.status}</p>
          )}
        </div>
      </div>

      {/* Due Date Input */}
      <div>
        <label htmlFor="task-due-date" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
          Due Date
        </label>
        <input
          type="date"
          id="task-due-date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="w-full input-field text-sm bg-slate-900 cursor-pointer"
        />
        {errors.dueDate && (
          <p className="text-xs text-rose-400 mt-1.5 font-medium">{errors.dueDate}</p>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800/40">
        <Button 
          variant="outline" 
          onClick={onClose} 
          disabled={submitting}
        >
          Cancel
        </Button>
        <Button 
          type="submit" 
          variant="primary" 
          loading={submitting}
        >
          {initialData ? 'Update Task' : 'Create Task'}
        </Button>
      </div>
    </form>
  );
}

export default TaskForm;
