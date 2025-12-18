import { fetchClient } from "../api/fetchClient";
import type { Task, CreateTaskData } from "../types/task";

export const TaskService = {
  getAll: async () => fetchClient<Task[]>("/tasks"),

  getById: async (id: string) => fetchClient<Task>(`/tasks/${id}`),

  create: async (task: CreateTaskData) =>
    fetchClient<Task>("/tasks", {
      method: "POST",
      body: task,
    }),

  update: async (id: string, task: Partial<CreateTaskData>) =>
    fetchClient<Task>(`/tasks/${id}`, {
      method: "PUT",
      body: task,
    }),

  delete: async (id: string) =>
    fetchClient(`/tasks/${id}`, {
      method: "DELETE",
    }),
};
