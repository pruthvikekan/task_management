'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useTasks } from '@/hooks/useTasks';
import { Sidebar } from '@/components/Sidebar';
import { Navbar } from '@/components/Navbar';
import { TaskList } from '@/components/TaskList';
import { Modal } from '@/components/Modal';
import { TaskForm } from '@/components/TaskForm';
import { Loader } from '@/components/Loader';
import { toast } from 'react-hot-toast';

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  
  // Tasks Hook
  const tasksHook = useTasks();
  const { 
    tasks, 
    loading: tasksLoading, 
    stats, 
    createTask, 
    updateTask, 
    deleteTask, 
    toggleComplete 
  } = tasksHook;

  // Responsive mobile sidebar drawer toggle
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Task form modal states
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // Redirect if not authenticated (as backup to middleware)
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  if (authLoading) {
    return <Loader fullPage size="lg" />;
  }

  if (!user) {
    return null; // Will redirect shortly
  }

  // Handle click to create a new task
  const handleCreateClick = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  // Handle click to edit an existing task
  const handleEditClick = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  // Handle modal form submission
  const handleFormSubmit = async (formData) => {
    try {
      if (editingTask) {
        // Edit mode
        await updateTask(editingTask.id, formData);
        toast.success('Task details updated successfully.');
      } else {
        // Create mode
        await createTask(formData);
        toast.success('New task created successfully.');
      }
      setModalOpen(false);
      setEditingTask(null);
    } catch (err) {
      console.error(err);
      toast.error(err.message || 'Failed to save task.');
      throw err; // Forward to form component to display error inline
    }
  };

  // Handle task deletion
  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);
      toast.success('Task deleted successfully.');
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete task.');
    }
  };

  // Handle task toggle completion
  const handleToggleComplete = async (task) => {
    try {
      const updated = await toggleComplete(task);
      if (updated.status === 'COMPLETED') {
        toast.success(`"${task.title}" completed!`);
      } else {
        toast.success(`"${task.title}" marked as pending.`);
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to update task status.');
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#0b0f19]">
      
      {/* 1. LEFT SIDEBAR PANEL */}
      <Sidebar
        stats={stats}
        onCreateTaskClick={handleCreateClick}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* 2. MAIN CONTENT AREA */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top Navbar */}
        <Navbar onToggleSidebar={() => setSidebarOpen(true)} />

        {/* Dashboard Scrollable Body */}
        <main className="flex-1 overflow-y-auto px-6 py-8">
          <div className="mx-auto max-w-7xl space-y-6">
            
            {/* Greeting Header */}
            <div>
              <h1 className="text-2xl font-extrabold text-white tracking-wide sm:text-3xl">
                Hello, {user.name.split(' ')[0]} 👋
              </h1>
              <p className="text-sm text-slate-400 mt-1">
                Here is a summary of your workspace activities and task priorities.
              </p>
            </div>

            {/* Task List (Filters, Grid, Empty States, Pagination) */}
            <TaskList
              {...tasksHook}
              onEdit={handleEditClick}
              onDelete={handleDeleteTask}
              onToggleComplete={handleToggleComplete}
            />

          </div>
        </main>
      </div>

      {/* 3. TASK CREATE/EDIT DIALOG MODAL */}
      <Modal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingTask(null);
        }}
        title={editingTask ? 'Edit Task Details' : 'Create a New Task'}
      >
        <TaskForm
          initialData={editingTask}
          onSubmit={handleFormSubmit}
          onClose={() => {
            setModalOpen(false);
            setEditingTask(null);
          }}
        />
      </Modal>

    </div>
  );
}
