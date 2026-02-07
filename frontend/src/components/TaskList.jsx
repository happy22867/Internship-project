import TaskItem from "./TaskItem";

function TaskList({ tasks, refreshTasks }) {
  if (tasks.length === 0) {
    return <p className="empty">No tasks yet.</p>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          refreshTasks={refreshTasks}
        />
      ))}
    </div>
  );
}

export default TaskList;
