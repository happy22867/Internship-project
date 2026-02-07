import { useEffect, useState } from "react";
import { getTasks } from "../services/api";
import TaskList from "../components/TaskList";
import { Link } from "react-router-dom";

function TaskListPage() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="container list-page">
      <div className="header">
        <h1>Task Manager</h1>
        <Link to="/add" className="btn">+ Add Task</Link>
      </div>

      <TaskList tasks={tasks} refreshTasks={fetchTasks} />
    </div>
  );
}

export default TaskListPage;
