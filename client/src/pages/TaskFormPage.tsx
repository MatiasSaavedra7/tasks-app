import { useNavigate, useParams } from "react-router";
import { useState } from "react";
import { useTask, useTaskMutation } from "../hooks/useTasks";
import type { Task } from "../types/task";

function TaskForm({
  task,
  isEditing,
}: {
  task?: Task | null;
  isEditing: boolean;
}) {
  const params = useParams();
  const navigate = useNavigate();

  // Hook para Crear/Actualizar una Tarea
  const {
    createTask,
    updateTask,
    loading: mutationLoading,
  } = useTaskMutation();

  // Estado
  const [title, setTitle] = useState(task?.title || "");
  const [description, setDescription] = useState(task?.description || "");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const options = {
      onSuccess: () => navigate("/"),
      onError: (error: Error) => alert(`Error: ${error.message}`),
    };

    if (isEditing && task?._id) {
      await updateTask(task._id, { title, description }, options);
    } else {
      await createTask({ title, description, completed: false }, options);
    }
  };

  return (
    <div className="flex items-center justify-center h-full">
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-800 p-10 rounded-md w-full max-w-md shadow-lg"
      >
        <h1 className="text-2xl font-bold mb-4 text-(--text-color)">
          {isEditing ? "Edit Task" : "Create Task"}
        </h1>

        <label
          htmlFor="title"
          className="block text-sm font-bold mb-2 text-(--text-color)"
        >
          Title
        </label>
        <input
          type="text"
          id="title"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full bg-zinc-700 text-white px-4 py-2 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          autoFocus
          disabled={mutationLoading}
        />

        <label
          htmlFor="description"
          className="block text-sm font-bold mb-2 text-(--text-color)"
        >
          Description
        </label>
        <textarea
          id="description"
          rows={3}
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full bg-zinc-700 text-white px-4 py-2 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          disabled={mutationLoading}
        ></textarea>

        <button
          type="submit"
          disabled={mutationLoading}
          className="btn bg-(--primary-color) hover:opacity-90 text-white font-bold py-2 px-4 rounded-md transition-all w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {mutationLoading
            ? "Saving..."
            : params.id
            ? "Save Changes"
            : "Create Task"}
        </button>
      </form>
    </div>
  );
}

function TaskFormPage() {
  const { id } = useParams();
  const { data: task, loading: taskLoading } = useTask(id);

  if (id && taskLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-(--text-color) animate-pulse pointer-events-none">
          Loading task...
        </p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center h-full">
      {/* 
        Al usar key={task?._id}, React destruye y recrea el TaskForm en cuanto el ID de la tarea cambia (de undefined a el id real). Esto elimina la necesidad de useEffect.
      */}
      <TaskForm key={task?._id || "new"} task={task} isEditing={!!id} />
    </div>
  );
}

export default TaskFormPage;
