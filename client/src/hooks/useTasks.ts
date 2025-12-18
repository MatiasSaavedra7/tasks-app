import { useState, useEffect, useCallback } from "react";
import type { Task, CreateTaskData, UpdateTaskData } from "../types/task";
import { TaskService } from "../services/task.service";

interface HookOptions {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

// Hook para obtener todas las Tareas
export const useTasks = () => {
  const [data, setData] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchTasks = useCallback(async () => {
    setLoading(true);

    try {
      const result = await TaskService.getAll();
      setData(result);
    } catch (error) {
      setError(error as Error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  return { data, loading, error, refetch: fetchTasks };
};

// Hook para obtener una sola Tarea
export const useTask = (id: string | undefined) => {
  const [data, setData] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchTask = useCallback(async () => {
    if (!id) {
      return;
    }

    setLoading(true);

    try {
      const result = await TaskService.getById(id);
      setData(result);
    } catch (error) {
      setError(error as Error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchTask();
  }, [fetchTask]);

  return { data, loading, error, refetch: fetchTask };
};

// Hook para ABM (Alta, Baja, Modificacion)
export const useTaskMutation = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const createTask = async (task: CreateTaskData, options?: HookOptions) => {
    setLoading(true);

    try {
      await TaskService.create(task);
      options?.onSuccess?.();
    } catch (error) {
      setError(error as Error);
      options?.onError?.(error as Error);
    } finally {
      setLoading(false);
    }
  };

  const updateTask = async (
    id: string,
    task: UpdateTaskData,
    options?: HookOptions
  ) => {
    setLoading(true);

    try {
      await TaskService.update(id, task);
      options?.onSuccess?.();
    } catch (error) {
      setError(error as Error);
      options?.onError?.(error as Error);
    } finally {
      setLoading(false);
    }
  };

  const deleteTask = async (id: string, options?: HookOptions) => {
    setLoading(true);

    try {
      await TaskService.delete(id);
      options?.onSuccess?.();
    } catch (error) {
      setError(error as Error);
      options?.onError?.(error as Error);
    } finally {
      setLoading(false);
    }
  };

  return { createTask, updateTask, deleteTask, loading, error };
};
