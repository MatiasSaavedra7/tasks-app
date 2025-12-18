import { TaskRepository } from "../repositories/TaskRepository";
import ITask from "../interfaces/ITask";

export class TaskService {
  private taskRepository: TaskRepository;

  constructor() {
    this.taskRepository = new TaskRepository();
  }

  public async getTasks(): Promise<ITask[]> {
    return await this.taskRepository.getTasks();
  }

  public async getTask(id: string): Promise<ITask | null> {
    return await this.taskRepository.getTask(id);
  }

  public async createTask(task: Partial<ITask>): Promise<ITask> {
    return await this.taskRepository.createTask(task);
  }

  public async updateTask(id: string, task: Partial<ITask>): Promise<ITask | null> {
    return await this.taskRepository.updateTask(id, task);
  }

  public async deleteTask(id: string): Promise<ITask | null> {
    return await this.taskRepository.deleteTask(id);
  }
}