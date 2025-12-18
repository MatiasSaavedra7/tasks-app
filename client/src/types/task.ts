export interface Task {
  _id: string;
  title: string;
  description: string;
  createdAt?: string;
  updatedAt?: string;
  completed?: boolean;
}

export type CreateTaskData = Omit<Task, "_id" | "createdAt" | "updatedAt">;

export type UpdateTaskData = Partial<CreateTaskData> & { completed?: boolean };