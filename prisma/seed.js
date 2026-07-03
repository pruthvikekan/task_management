const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  // 1. Clean up existing data
  await prisma.task.deleteMany({});
  await prisma.user.deleteMany({});

  // 2. Create default user
  const email = 'test@example.com';
  const hashedPassword = await bcrypt.hash('Password123', 10);
  
  const user = await prisma.user.create({
    data: {
      name: 'John Doe',
      email: email,
      password: hashedPassword
    }
  });
  console.log(`Created default user: ${user.name} (${user.email})`);

  // 3. Create dummy tasks for default user
  const today = new Date();
  
  const tasksData = [
    {
      title: 'Design Database Schema',
      description: 'Create PostgreSQL database schema models for User and Task tables using Prisma ORM definitions.',
      status: 'COMPLETED',
      priority: 'HIGH',
      dueDate: new Date(new Date().setDate(today.getDate() + 1)),
      userId: user.id
    },
    {
      title: 'Implement Authentication API',
      description: 'Develop JWT authentication flow with secure HTTP-only cookies, password encryption, and protection middleware.',
      status: 'COMPLETED',
      priority: 'HIGH',
      dueDate: new Date(new Date().setDate(today.getDate() + 3)),
      userId: user.id
    },
    {
      title: 'Build Frontend Dashboard UI',
      description: 'Assemble Sidebar stats counters, search filters, task lists, and dialog modal forms using React 19 client hooks.',
      status: 'PENDING',
      priority: 'MEDIUM',
      dueDate: new Date(new Date().setDate(today.getDate() + 5)),
      userId: user.id
    },
    {
      title: 'Write Integration Tests',
      description: 'Add Jest unit tests for database relations and verify API handler route status returns (200, 401, 404).',
      status: 'PENDING',
      priority: 'LOW',
      dueDate: new Date(new Date().setDate(today.getDate() + 7)),
      userId: user.id
    }
  ];

  for (const t of tasksData) {
    const task = await prisma.task.create({ data: t });
    console.log(`Created task: "${task.title}"`);
  }

  console.log('Seeding completed successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

