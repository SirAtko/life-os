import { prisma } from '../client';
import type { Task } from '@prisma/client';

export interface CreateTaskData {
  title: string;
  notes?: string;
  dueAt?: Date;
  repeatRule?: string;
  tags?: string[];
}

export interface UpdateTaskData {
  title?: string;
  notes?: string;
  dueAt?: Date;
  repeatRule?: string;
  tags?: string[];
  completedAt?: Date;
}

export class TaskRepository {
  async create(data: CreateTaskData): Promise<Task> {
    return prisma.task.create({
      data: {
        ...data,
        tags: JSON.stringify(data.tags || []),
      },
    });
  }

  async findById(id: string): Promise<Task | null> {
    return prisma.task.findUnique({
      where: { id },
    });
  }

  async findAll(): Promise<Task[]> {
    return prisma.task.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findDueToday(): Promise<Task[]> {
    const today = new Date();
    const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const endOfDay = new Date(startOfDay.getTime() + 24 * 60 * 60 * 1000);

    return prisma.task.findMany({
      where: {
        dueAt: {
          gte: startOfDay,
          lt: endOfDay,
        },
        completedAt: null,
      },
      orderBy: { dueAt: 'asc' },
    });
  }

  async findOverdue(): Promise<Task[]> {
    const now = new Date();
    return prisma.task.findMany({
      where: {
        dueAt: {
          lt: now,
        },
        completedAt: null,
      },
      orderBy: { dueAt: 'asc' },
    });
  }

  async update(id: string, data: UpdateTaskData): Promise<Task> {
    return prisma.task.update({
      where: { id },
      data: {
        ...data,
        tags: data.tags ? JSON.stringify(data.tags) : undefined,
      },
    });
  }

  async delete(id: string): Promise<Task> {
    return prisma.task.delete({
      where: { id },
    });
  }

  async complete(id: string): Promise<Task> {
    return prisma.task.update({
      where: { id },
      data: { completedAt: new Date() },
    });
  }

  async uncomplete(id: string): Promise<Task> {
    return prisma.task.update({
      where: { id },
      data: { completedAt: null },
    });
  }

  async findByTags(tags: string[]): Promise<Task[]> {
    return prisma.task.findMany({
      where: {
        tags: {
          contains: JSON.stringify(tags),
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}
