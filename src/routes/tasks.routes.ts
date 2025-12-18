import { Router } from "express";
import { TaskController } from "../controllers/TaskController";
import { authRequired } from "../middlewares/validateToken";

const router = Router();
const taskController = new TaskController();

// GET: Obtener todas las Tareas
router.get('/', taskController.getTasks);

// GET: Obtener una Tarea por su ID 
router.get('/:id', taskController.getTask);

// POST: Crear una Tarea
router.post('/', authRequired ,taskController.createTask);

// PUT: Actualizar una Tarea
router.put('/:id', authRequired, taskController.updateTask);

// DELETE: Eliminar una Tarea
router.delete('/:id', authRequired, taskController.deleteTask);

export default router;