import { useState } from "react";
import { createTask, updateTask } from "../services/api";

function TaskForm({ existingTask, refreshTasks }) {
  const [title, setTitle] = useState(existingTask?.title || "");
  const [description, setDescription] = useState(
    existingTask?.description || ""
  );
  const [completed, setCompleted] = useState(
    existingTask?.completed || false
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      title,
      description,
      completed,
    };

    if (existingTask) {
      await updateTask(existingTask._id, payload);
    } else {
      await createTask(payload);
    }

    refreshTasks();
  };

  return (
    <div className="card">
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Task description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <select
          value={completed ? "Completed" : "Pending"}
          onChange={(e) =>
            setCompleted(e.target.value === "Completed")
          }
        >
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>

        <button type="submit">
          {existingTask ? "Update Task" : "Add Task"}
        </button>
      </form>
    </div>
  );
}

export default TaskForm;
