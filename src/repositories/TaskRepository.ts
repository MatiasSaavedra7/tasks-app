import Task from "../models/TaskModel";
import ITask from "../interfaces/ITask";

export class TaskRepository {
  public async getTasks(): Promise<ITask[]> {
    const tasks = await Task.find();
    return tasks;
  }

  public async getTask(id: string): Promise<ITask | null> {
    const task = await Task.findById(id);
    return task;
  }

  public async createTask(task: Partial<ITask>): Promise<ITask> {
    const newTask = new Task(task);
    await newTask.save();
    return newTask;
  }

  public async updateTask(id: string, task: Partial<ITask>): Promise<ITask | null> {
    const updatedTask = await Task.findByIdAndUpdate(id, task, { new: true });
    return updatedTask;
  }

  public async deleteTask(id: string): Promise<ITask | null> {
    const deletedTask = await Task.findByIdAndDelete(id);
    return deletedTask;
  }

}