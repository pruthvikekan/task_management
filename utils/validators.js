import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters long' }).max(50),
  email: z.string().email({ message: 'Please enter a valid email address' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters long' })
});

export const loginSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address' }),
  password: z.string().min(1, { message: 'Password is required' })
});

export const taskSchema = z.object({
  title: z.string().min(1, { message: 'Title is required' }).max(100),
  description: z.string().max(500).optional().nullable(),
  status: z.enum(['PENDING', 'COMPLETED'], {
    errorMap: () => ({ message: 'Status must be either PENDING or COMPLETED' })
  }),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH'], {
    errorMap: () => ({ message: 'Priority must be LOW, MEDIUM, or HIGH' })
  }),
  dueDate: z.string().or(z.date()).optional().nullable().transform((val) => {
    if (!val) return null;
    return new Date(val);
  })
});
