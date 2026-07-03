import React from 'react';

/**
 * Premium Loading Spinner Component
 * @param {object} props
 * @param {string} [props.size='md'] - 'sm', 'md', 'lg'
 * @param {boolean} [props.fullPage=false] - Whether to render centered in full viewport
 */
export function Loader({ size = 'md', fullPage = false }) {
  const sizeClasses = {
    sm: 'w-6 h-6 border-2',
    md: 'w-10 h-10 border-3',
    lg: 'w-16 h-16 border-4'
  };

  const containerClass = fullPage 
    ? 'fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md'
    : 'flex items-center justify-center p-4';

  return (
    <div className={containerClass}>
      <div className="relative">
        {/* Outer glowing track */}
        <div className={`rounded-full border-slate-800 ${sizeClasses[size]}`}></div>
        {/* Spinning indicator */}
        <div className={`absolute top-0 left-0 rounded-full border-t-indigo-500 border-r-transparent border-b-transparent border-l-transparent animate-spin ${sizeClasses[size]}`}></div>
      </div>
    </div>
  );
}

export default Loader;
