import TaskList from "../components/TaskList";

interface TasksPageProps {
  filter?: "all" | "pending";
}

function TasksPage({ filter = "all" }: TasksPageProps) {
  return (
    <div>
      <h1 className="text-3xl font-bold text-center">
        {filter === "all" ? "All Tasks" : "Pending Tasks"}
      </h1>
      <TaskList filter={filter} />
    </div>
  );
}

export default TasksPage;
