import { Link } from "react-router";
import { useTasks, useTaskMutation } from "../hooks/useTasks";
import type { Task } from "../types/task";
import { PencilIcon } from "./icons/PencilIcon";
import { TrashIcon } from "./icons/TrashIcon";

interface TaskListProps {
  filter?: "all" | "pending";
}

function TaskList({ filter = "all" }: TaskListProps) {
  // Hook para obtener las Tareas
  const { data: tasks, loading, error, refetch } = useTasks();

  // Hook ABM de Tareas
  const {
    updateTask,
    deleteTask,
    loading: mutationLoading,
  } = useTaskMutation();

  const handleToggleComplete = async (task: Task) => {
    await updateTask(
      task._id,
      { completed: !task.completed },
      { onSuccess: () => refetch() }
    );
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      await deleteTask(id, {
        onSuccess: () => refetch()
      });
    }
  };

  // Estado de carga inicial
  if (loading)
    return (
      <div className="text-center py-4 text-(--text-color)">
        Loading tasks...
      </div>
    );
  
  // Estado de Error
  if (error)
    return (
      <div className="text-center text-red-500 py-4">
        Error: {error.message}
      </div>
    );

  const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") return !task.completed;
    return true;
  });

  if (!filteredTasks || filteredTasks.length === 0) {
    return (
      <p className="text-center text-(--text-color) opacity-70 mt-8">
        No tasks found.
      </p>
    );
  }

  return (
    <div className={`card-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 ${mutationLoading ? 'opacity-50 pointer-events-none' : ''}`}>
      {filteredTasks.map((task) => (
        <div
          key={task._id}
          className="card shadow-md transition-shadow hover:shadow-lg relative group"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1 pr-4">
              <h2
                className={`text-xl font-bold mb-2 ${
                  task.completed ? "line-through opacity-60" : ""
                }`}
              >
                {task.title}
              </h2>
              <p
                className={`text-(--text-color) opacity-80 ${
                  task.completed ? "line-through opacity-50" : ""
                }`}
              >
                {task.description}
              </p>
            </div>

            {/* Checkbox */}
            <div className="mt-1">
              <input
                type="checkbox"
                checked={!!task.completed}
                // Deshabilitar si hay una operacion en curso
                disabled={mutationLoading}
                onChange={() => handleToggleComplete(task)}
                className="w-6 h-6 cursor-pointer accent-green-500"
                title={
                  task.completed ? "Mark as incomplete" : "Mark as completed"
                }
              />
            </div>
          </div>

          <div className="card-footer mt-4 pt-2 border-(--border-color) flex justify-end gap-2">
            <Link
              to={`/tasks/edit/${task._id}`}
              className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
              title="Edit"
            >
              <PencilIcon />
            </Link>
            <button
              onClick={() => handleDelete(task._id)}
              // Deshabilitar si hay una operacion en curso
              disabled={mutationLoading}
              className="p-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
              title="Delete"
            >
              <TrashIcon />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
