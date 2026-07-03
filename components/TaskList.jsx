'use client';

import React, { useState, useEffect } from 'react';
import { Search, ArrowUpDown, ChevronLeft, ChevronRight, Inbox, Filter, ChevronDown } from 'lucide-react';
import { TaskCard } from './TaskCard';
import { Loader } from './Loader';
import { Button } from './Button';

/**
 * TaskList Component
 * Controls query filters, handles task rendering, loading overlay, and pagination footer.
 */
export function TaskList({
  tasks,
  loading,
  pagination,
  search,
  setSearch,
  status,
  setStatus,
  priority,
  setPriority,
  sortBy,
  setSortBy,
  sortOrder,
  setSortOrder,
  page,
  setPage,
  onEdit,
  onDelete,
  onToggleComplete
}) {
  const [localSearch, setLocalSearch] = useState(search);

  // Sync local search input with parent search state (for example, on reset)
  useEffect(() => {
    setLocalSearch(search);
  }, [search]);

  // Debounce search input submission or submit on Enter/Button click
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearch(localSearch);
    setPage(1);
  };

  const handleFilterChange = (setter) => (e) => {
    setter(e.target.value);
    setPage(1);
  };

  const toggleSortOrder = () => {
    setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    setPage(1);
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setPage(newPage);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* 1. QUERY & FILTER CONTROLS BAR */}
      <div className="glass-card rounded-2xl p-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Search Input Form */}
        <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search tasks by title or content..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full input-field input-field-icon text-sm pr-20"
          />
          <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-500" />
          <button
            type="submit"
            className="absolute right-2.5 top-2 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors shadow-sm"
          >
            Search
          </button>
        </form>

        {/* Filter and Sorting Options Group */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Status Filter */}
          <div className="relative flex items-center bg-slate-900 border border-slate-800 hover:border-slate-700/80 rounded-xl pl-3 pr-7 py-2 text-xs transition-colors duration-150">
            <Filter className="w-3.5 h-3.5 text-indigo-400 mr-1.5" />
            <select
              value={status}
              onChange={handleFilterChange(setStatus)}
              className="bg-transparent text-slate-200 font-semibold focus:outline-none cursor-pointer appearance-none pr-3"
            >
              <option value="" className="bg-slate-950 text-slate-300">All Statuses</option>
              <option value="PENDING" className="bg-slate-950 text-slate-300">Pending</option>
              <option value="COMPLETED" className="bg-slate-950 text-slate-300">Completed</option>
            </select>
            <ChevronDown className="absolute right-2.5 top-[10px] w-3.5 h-3.5 text-slate-500 pointer-events-none" />
          </div>

          {/* Priority Filter */}
          <div className="relative flex items-center bg-slate-900 border border-slate-800 hover:border-slate-700/80 rounded-xl pl-3 pr-7 py-2 text-xs transition-colors duration-150">
            <Filter className="w-3.5 h-3.5 text-amber-400 mr-1.5" />
            <select
              value={priority}
              onChange={handleFilterChange(setPriority)}
              className="bg-transparent text-slate-200 font-semibold focus:outline-none cursor-pointer appearance-none pr-3"
            >
              <option value="" className="bg-slate-950 text-slate-300">All Priorities</option>
              <option value="LOW" className="bg-slate-950 text-slate-300">Low Priority</option>
              <option value="MEDIUM" className="bg-slate-950 text-slate-300">Medium Priority</option>
              <option value="HIGH" className="bg-slate-950 text-slate-300">High Priority</option>
            </select>
            <ChevronDown className="absolute right-2.5 top-[10px] w-3.5 h-3.5 text-slate-500 pointer-events-none" />
          </div>

          {/* Sort By Field Select */}
          <div className="relative flex items-center bg-slate-900 border border-slate-800 hover:border-slate-700/80 rounded-xl pl-3 pr-7 py-2 text-xs transition-colors duration-150">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 mr-1.5" />
            <select
              value={sortBy}
              onChange={handleFilterChange(setSortBy)}
              className="bg-transparent text-slate-200 font-semibold focus:outline-none cursor-pointer appearance-none pr-3"
            >
              <option value="createdAt" className="bg-slate-950 text-slate-300">Date Created</option>
              <option value="dueDate" className="bg-slate-950 text-slate-300">Due Date</option>
              <option value="title" className="bg-slate-950 text-slate-300">Alphabetical</option>
              <option value="priority" className="bg-slate-950 text-slate-300">Priority Rank</option>
            </select>
            <ChevronDown className="absolute right-2.5 top-[10px] w-3.5 h-3.5 text-slate-500 pointer-events-none" />
          </div>

          {/* Sort Order Direction Toggle Button */}
          <Button
            variant="secondary"
            size="sm"
            onClick={toggleSortOrder}
            className="h-[38px] px-3 border border-slate-800 hover:border-slate-700 font-bold"
            title={sortOrder === 'asc' ? 'Sorting Ascending' : 'Sorting Descending'}
          >
            <span className="uppercase text-[10px] tracking-widest">{sortOrder}</span>
          </Button>
        </div>
      </div>

      {/* 2. TASKS GRID SECTION */}
      <div className="relative min-h-[300px]">
        {loading ? (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-950/20 rounded-2xl">
            <Loader size="lg" />
          </div>
        ) : tasks.length === 0 ? (
          /* Empty State */
          <div className="glass-card rounded-2xl py-16 px-4 flex flex-col items-center justify-center text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-900 border border-slate-800 text-slate-600 mb-4 animate-pulse">
              <Inbox className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-white tracking-wide">No tasks matched</h3>
            <p className="text-sm text-slate-500 mt-1 max-w-sm">
              Try adjusting your search keywords, clear filters, or create a brand new task to get started!
            </p>
            {(search || status || priority) && (
              <Button
                variant="outline"
                size="sm"
                className="mt-5 rounded-xl"
                onClick={() => {
                  setSearch('');
                  setStatus('');
                  setPriority('');
                  setLocalSearch('');
                }}
              >
                Reset Filters
              </Button>
            )}
          </div>
        ) : (
          /* Responsive Cards Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={onEdit}
                onDelete={onDelete}
                onToggleComplete={onToggleComplete}
              />
            ))}
          </div>
        )}
      </div>

      {/* 3. PAGINATION FOOTER */}
      {pagination.totalPages > 1 && !loading && (
        <div className="flex items-center justify-between border-t border-slate-800/60 pt-6">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
            Showing {tasks.length} of {pagination.totalCount} Tasks
          </p>

          <div className="flex items-center gap-3">
            {/* Previous Page Button */}
            <button
              onClick={() => handlePageChange(page - 1)}
              disabled={page === 1}
              className="flex items-center justify-center h-9 w-9 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors disabled:opacity-30 disabled:pointer-events-none active:scale-95"
              aria-label="Previous page"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Page indicator */}
            <span className="text-sm font-bold text-slate-200 tracking-wider">
              Page {page} of {pagination.totalPages}
            </span>

            {/* Next Page Button */}
            <button
              onClick={() => handlePageChange(page + 1)}
              disabled={page === pagination.totalPages}
              className="flex items-center justify-center h-9 w-9 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors disabled:opacity-30 disabled:pointer-events-none active:scale-95"
              aria-label="Next page"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TaskList;
