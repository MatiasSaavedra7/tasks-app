import { Request, Response } from "express";
import { TaskService } from "../services/TaskService";

export class TaskController {
  private taskService: TaskService;

  constructor() {
    this.taskService = new TaskService();
  }

  // Obtener todas las Tareas
  public getTasks = async (req: Request, res: Response): Promise<any> => {
    try {
      const tasks = await this.taskService.getTasks();
      res.json(tasks);
    } catch (error) {
      res.status(500).json({ message: "Error al obtener las tareas", error });
    }
  }
  
  // Obtener una Tarea por su ID
  public getTask = async (req: Request, res: Response): Promise<any> => {
    try {
      const task = await this.taskService.getTask(req.params.id);
      if (!task) {
        return res.status(404).json({ message: "Tarea no encontrada" });
      }
      res.json(task);
    } catch (error) {
      res.status(500).json({ message: "Error al obtener la tarea", error });
    }
  }

  // Crear una Tarea
  public createTask = async (req: Request, res: Response): Promise<any> => {
    try {
      const newTask = await this.taskService.createTask(req.body);
      res.status(201).json(newTask);
    } catch (error) {
      res.status(500).json({ message: "Error al crear la tarea", error });
    }
  }

  // Actualizar una Tarea
  public updateTask = async (req: Request, res: Response): Promise<any> => {
    try {
      const updatedTask = await this.taskService.updateTask(req.params.id, req.body);
      if (!updatedTask) {
        return res.status(404).json({ message: "Tarea no encontrada" });
      }
      res.json(updatedTask);
    } catch (error) {
      res.status(500).json({ message: "Error al actualizar la tarea", error });
    }
  }

  // Eliminar una Tarea
  public deleteTask = async (req: Request, res: Response): Promise<any> => {
    try {
      const deletedTask = await this.taskService.deleteTask(req.params.id);
      if (!deletedTask) {
        return res.status(404).json({ message: "Tarea no encontrada" });
      }
      res.json(deletedTask);
    } catch (error) {
      res.status(500).json({ message: "Error al eliminar la tarea", error });
    }
  }

}