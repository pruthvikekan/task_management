/**
 * Formats a Date object or string to a human-readable local date string.
 * @param {Date|string} dateVal - The date to format.
 * @returns {string} Formatted date string (e.g. "Jun 29, 2026") or "No due date".
 */
export function formatDate(dateVal) {
  if (!dateVal) return 'No due date';
  const date = new Date(dateVal);
  if (isNaN(date.getTime())) return 'No due date';
  
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

/**
 * Returns HTML inputs date value format (YYYY-MM-DD).
 * @param {Date|string} dateVal 
 * @returns {string} Formatted date for input element.
 */
export function formatInputDate(dateVal) {
  if (!dateVal) return '';
  const date = new Date(dateVal);
  if (isNaN(date.getTime())) return '';
  return date.toISOString().split('T')[0];
}

/**
 * Returns Tailwind class names for Priority Badges.
 * @param {string} priority - LOW, MEDIUM, or HIGH.
 * @returns {string} CSS classes.
 */
export function getPriorityStyles(priority) {
  switch (priority) {
    case 'HIGH':
      return 'bg-rose-500/10 text-rose-400 border border-rose-500/20';
    case 'MEDIUM':
      return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
    case 'LOW':
      return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
    default:
      return 'bg-slate-500/10 text-slate-400 border border-slate-500/20';
  }
}

/**
 * Returns Tailwind class names for Status Badges.
 * @param {string} status - PENDING or COMPLETED.
 * @returns {string} CSS classes.
 */
export function getStatusStyles(status) {
  switch (status) {
    case 'COMPLETED':
      return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
    case 'PENDING':
      return 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20';
    default:
      return 'bg-slate-500/10 text-slate-400 border border-slate-500/20';
  }
}

/**
 * Simple conditional class merger (clsx alternative).
 * @param  {...any} classes 
 * @returns {string} Combined classes.
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}
