'use client';

import React, { useState } from 'react';
import { Calendar, Trash2, Edit3, CheckCircle2, Circle, Clock } from 'lucide-react';
import { formatDate, getPriorityStyles, getStatusStyles, cn } from '@/utils/helpers';

/**
 * Task Card Component
 * Displays a single task and exposes actions for editing, deleting, and status toggling.
 */
export function TaskCard({
  task,
  onEdit,
  onDelete,
  onToggleComplete
}) {
  const [deleting, setDeleting] = useState(false);
  const [completing, setCompleting] = useState(false);

  const isCompleted = task.status === 'COMPLETED';

  // Handler for toggle complete
  const handleToggle = async () => {
    setCompleting(true);
    try {
      await onToggleComplete(task);
    } catch (err) {
      console.error(err);
    } finally {
      setCompleting(false);
    }
  };

  // Handler for delete
  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this task?')) {
      setDeleting(true);
      try {
        await onDelete(task.id);
      } catch (err) {
        console.error(err);
        setDeleting(false);
      }
    }
  };

  return (
    <div 
      className={cn(
        "glass-card relative overflow-hidden rounded-2xl p-6 transition-all duration-300 animate-fade-in flex flex-col justify-between h-56",
        isCompleted ? "opacity-75 border-emerald-500/20 bg-slate-900/40" : ""
      )}
    >
      {/* Glow highlight for high priority */}
      {!isCompleted && task.priority === 'HIGH' && (
        <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-rose-500/80 to-coral-600/80" />
      )}

      {/* Card Header: Checkbox & Title */}
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            {/* Toggle Status Checkbox Button */}
            <button
              onClick={handleToggle}
              disabled={completing}
              className="mt-0.5 flex-shrink-0 text-slate-400 hover:text-indigo-400 transition-colors disabled:opacity-50"
              aria-label={isCompleted ? "Mark task as pending" : "Complete task"}
            >
              {isCompleted ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              ) : (
                <Circle className="w-5 h-5 text-slate-500 hover:text-indigo-400" />
              )}
            </button>
            
            {/* Title */}
            <h4 
              className={cn(
                "text-base font-semibold tracking-wide text-white truncate break-words flex-1 leading-snug",
                isCompleted ? "line-through text-slate-500 font-normal" : ""
              )}
            >
              {task.title}
            </h4>
          </div>
          
          {/* Action buttons (Edit / Delete) */}
          <div className="flex items-center gap-1 flex-shrink-0">
            <button
              onClick={() => onEdit(task)}
              disabled={deleting}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-indigo-400 transition-all active:scale-90"
              title="Edit Task"
            >
              <Edit3 className="w-4 h-4" />
            </button>
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-500/10 hover:text-rose-400 transition-all active:scale-90"
              title="Delete Task"
            >
              {deleting ? (
                <svg className="animate-spin h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                </svg>
              ) : (
                <Trash2 className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Task Description */}
        <p 
          className={cn(
            "text-sm text-slate-400 mt-2 line-clamp-3 leading-relaxed",
            isCompleted ? "text-slate-500" : ""
          )}
        >
          {task.description || <span className="italic text-slate-600">No description provided</span>}
        </p>
      </div>

      {/* Card Footer: Badges & Due Date */}
      <div className="mt-4 pt-4 border-t border-slate-800/40 flex items-center justify-between gap-2 flex-wrap text-xs">
        <div className="flex items-center gap-2">
          {/* Priority Badge */}
          <span className={cn("px-2 py-0.5 rounded-md font-semibold tracking-wider uppercase text-[10px]", getPriorityStyles(task.priority))}>
            {task.priority}
          </span>
          {/* Status Badge */}
          <span className={cn("px-2 py-0.5 rounded-md font-semibold tracking-wider uppercase text-[10px]", getStatusStyles(task.status))}>
            {task.status}
          </span>
        </div>

        {/* Due Date Indicator */}
        <div className="flex items-center gap-1.5 text-slate-500 font-medium">
          <Calendar className="w-3.5 h-3.5" />
          <span className={cn(
            task.dueDate && new Date(task.dueDate) < new Date() && !isCompleted ? "text-rose-400" : ""
          )}>
            {formatDate(task.dueDate)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default TaskCard;
