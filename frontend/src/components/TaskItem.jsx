import { deleteTask } from "../services/api";
import { Link } from "react-router-dom";

function TaskItem({ task, refreshTasks }) {
  const removeTask = async () => {
    await deleteTask(task._id);
    refreshTasks();
  };

  return (
    <div className="task-card">
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <span className={`status-badge ${task.completed ? "done" : "pending"}`}>
        {task.completed ? "✓ Completed" : "⏳ Pending"}
      </span>

      <div className="actions">
        <Link to={`/edit/${task._id}`} className="btn-small">Edit</Link>
        <button onClick={removeTask} className="btn-small danger">
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
