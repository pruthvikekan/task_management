'use client';

import { useState, useEffect, useCallback } from 'react';
import { taskService } from '@/services/taskService';

/**
 * Custom hook to manage tasks state, filtering, sorting, pagination, and CRUD operations.
 */
export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Pagination State
  const [pagination, setPagination] = useState({
    totalCount: 0,
    totalPages: 1,
    currentPage: 1,
    limit: 6
  });

  // Dashboard Stats State
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    pending: 0,
    highPriority: 0
  });

  // Query Filter States
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState(''); // '', 'PENDING', 'COMPLETED'
  const [priority, setPriority] = useState(''); // '', 'LOW', 'MEDIUM', 'HIGH'
  const [sortBy, setSortBy] = useState('createdAt'); // 'createdAt', 'dueDate', 'title', 'priority'
  const [sortOrder, setSortOrder] = useState('desc'); // 'asc', 'desc'
  const [page, setPage] = useState(1);

  // Fetch Tasks from API
  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await taskService.fetchTasks({
        search,
        status,
        priority,
        sortBy,
        sortOrder,
        page,
        limit: pagination.limit
      });

      if (data.success) {
        setTasks(data.tasks);
        setPagination(data.pagination);
        setStats(data.stats);
      } else {
        setError(data.error || 'Failed to load tasks.');
      }
    } catch (err) {
      console.error('loadTasks Error:', err);
      setError(err.message || 'An error occurred while fetching tasks.');
    } finally {
      setLoading(false);
    }
  }, [search, status, priority, sortBy, sortOrder, page, pagination.limit]);

  // Load tasks whenever filters or pagination parameters change
  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  // CRUD Operations
  const createTask = async (taskData) => {
    setError(null);
    try {
      const data = await taskService.createTask(taskData);
      if (data.success) {
        // Reset query filters to default so the user can immediately see the new task
        const filtersAlreadyDefault = search === '' && status === '' && priority === '' && page === 1;
        
        setSearch('');
        setStatus('');
        setPriority('');
        setPage(1);
        
        // If filters were already at default, state changes won't trigger the useEffect, so refresh manually
        if (filtersAlreadyDefault) {
          await loadTasks();
        }
        return data.task;
      }
    } catch (err) {
      console.error('createTask Error:', err);
      throw err;
    }
  };

  const updateTask = async (id, taskData) => {
    setError(null);
    try {
      const data = await taskService.updateTask(id, taskData);
      if (data.success) {
        await loadTasks();
        return data.task;
      }
    } catch (err) {
      console.error('updateTask Error:', err);
      throw err;
    }
  };

  const deleteTask = async (id) => {
    setError(null);
    try {
      const data = await taskService.deleteTask(id);
      if (data.success) {
        // If we are on a page greater than 1, and we delete the only item on it, go back a page
        if (tasks.length === 1 && page > 1) {
          setPage((prev) => prev - 1);
        } else {
          await loadTasks();
        }
        return true;
      }
    } catch (err) {
      console.error('deleteTask Error:', err);
      throw err;
    }
  };

  const toggleComplete = async (task) => {
    const updatedStatus = task.status === 'COMPLETED' ? 'PENDING' : 'COMPLETED';
    return updateTask(task.id, {
      title: task.title,
      description: task.description,
      priority: task.priority,
      dueDate: task.dueDate,
      status: updatedStatus
    });
  };

  return {
    tasks,
    loading,
    error,
    pagination,
    stats,
    
    // Filters and query state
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
    
    // CRUD functions
    loadTasks,
    createTask,
    updateTask,
    deleteTask,
    toggleComplete
  };
}

export default useTasks;
