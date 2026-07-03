import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { taskSchema } from '@/utils/validators';

/**
 * GET /api/tasks
 * Fetches tasks for the authenticated user, supporting search, filters, sorting, and pagination.
 */
export async function GET(request) {
  try {
    const userId = request.headers.get('x-user-id');
    const { searchParams } = new URL(request.url);

    // Extract query parameters
    const search = searchParams.get('search') || '';
    const status = searchParams.get('status') || '';
    const priority = searchParams.get('priority') || '';
    const sortBy = searchParams.get('sortBy') || 'createdAt';
    const sortOrder = searchParams.get('sortOrder') || 'desc';
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '6', 10);
    
    const skip = (page - 1) * limit;

    // 1. Build where clause
    const where = { userId };

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } }
      ];
    }

    if (status) {
      where.status = status;
    }

    if (priority) {
      where.priority = priority;
    }

    // 2. Build order criteria
    const orderBy = {};
    // Ensure sorting field is valid to avoid Prisma syntax errors
    const validSortFields = ['title', 'status', 'priority', 'dueDate', 'createdAt', 'updatedAt'];
    const actualSortBy = validSortFields.includes(sortBy) ? sortBy : 'createdAt';
    orderBy[actualSortBy] = sortOrder.toLowerCase() === 'asc' ? 'asc' : 'desc';

    // 3. Query DB and Statistics
    const [tasks, filteredCount, totalCount, completedCount, pendingCount, highPriorityCount] = await Promise.all([
      prisma.task.findMany({
        where,
        orderBy,
        skip,
        take: limit
      }),
      prisma.task.count({ where }),
      prisma.task.count({ where: { userId } }),
      prisma.task.count({ where: { userId, status: 'COMPLETED' } }),
      prisma.task.count({ where: { userId, status: 'PENDING' } }),
      prisma.task.count({ where: { userId, priority: 'HIGH' } })
    ]);

    const totalPages = Math.ceil(filteredCount / limit);

    return NextResponse.json({
      success: true,
      tasks,
      pagination: {
        totalCount: filteredCount,
        totalPages,
        currentPage: page,
        limit
      },
      stats: {
        total: totalCount,
        completed: completedCount,
        pending: pendingCount,
        highPriority: highPriorityCount
      }
    });
  } catch (error) {
    console.error('GET /api/tasks Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch tasks.' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/tasks
 * Creates a new task associated with the authenticated user.
 */
export async function POST(request) {
  try {
    const userId = request.headers.get('x-user-id');
    const body = await request.json();

    // 1. Zod input validation
    const validation = taskSchema.safeParse(body);
    if (!validation.success) {
      const errorMsg = validation.error.errors[0]?.message || 'Invalid task input parameters';
      return NextResponse.json({ success: false, error: errorMsg }, { status: 400 });
    }

    const { title, description, status, priority, dueDate } = validation.data;

    // 2. Insert into PostgreSQL
    const task = await prisma.task.create({
      data: {
        title: title.trim(),
        description: description ? description.trim() : null,
        status,
        priority,
        dueDate,
        userId
      }
    });

    return NextResponse.json({ success: true, task }, { status: 201 });
  } catch (error) {
    console.error('POST /api/tasks Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create task.' },
      { status: 500 }
    );
  }
}
