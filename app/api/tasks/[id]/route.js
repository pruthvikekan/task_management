import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { taskSchema } from '@/utils/validators';

/**
 * Helper to retrieve a task and check ownership.
 * Returns the task object or null. Throws errors on DB failure.
 */
async function getTaskAndVerifyOwnership(id, userId) {
  return await prisma.task.findFirst({
    where: {
      id,
      userId
    }
  });
}

/**
 * GET /api/tasks/[id]
 * Fetches a single task by ID.
 */
export async function GET(request, { params }) {
  try {
    const userId = request.headers.get('x-user-id');
    const { id } = await params;

    const task = await getTaskAndVerifyOwnership(id, userId);
    if (!task) {
      return NextResponse.json(
        { success: false, error: 'Task not found or unauthorized' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, task }, { status: 200 });
  } catch (error) {
    console.error('GET /api/tasks/[id] Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch task.' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/tasks/[id]
 * Updates a single task by ID.
 */
export async function PUT(request, { params }) {
  try {
    const userId = request.headers.get('x-user-id');
    const { id } = await params;
    const body = await request.json();

    // 1. Verify task exists and is owned by the user
    const existingTask = await getTaskAndVerifyOwnership(id, userId);
    if (!existingTask) {
      return NextResponse.json(
        { success: false, error: 'Task not found or unauthorized' },
        { status: 404 }
      );
    }

    // 2. Validate update data
    const validation = taskSchema.safeParse(body);
    if (!validation.success) {
      const errorMsg = validation.error.errors[0]?.message || 'Invalid update parameters';
      return NextResponse.json({ success: false, error: errorMsg }, { status: 400 });
    }

    const { title, description, status, priority, dueDate } = validation.data;

    // 3. Perform update
    const updatedTask = await prisma.task.update({
      where: { id },
      data: {
        title: title.trim(),
        description: description ? description.trim() : null,
        status,
        priority,
        dueDate
      }
    });

    return NextResponse.json({ success: true, task: updatedTask }, { status: 200 });
  } catch (error) {
    console.error('PUT /api/tasks/[id] Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update task.' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/tasks/[id]
 * Deletes a single task by ID.
 */
export async function DELETE(request, { params }) {
  try {
    const userId = request.headers.get('x-user-id');
    const { id } = await params;

    // 1. Verify task exists and belongs to user
    const existingTask = await getTaskAndVerifyOwnership(id, userId);
    if (!existingTask) {
      return NextResponse.json(
        { success: false, error: 'Task not found or unauthorized' },
        { status: 404 }
      );
    }

    // 2. Delete task
    await prisma.task.delete({
      where: { id }
    });

    return NextResponse.json(
      { success: true, message: 'Task deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('DELETE /api/tasks/[id] Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete task.' },
      { status: 500 }
    );
  }
}
