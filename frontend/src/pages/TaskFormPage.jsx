import TaskForm from "../components/TaskForm";
import { useNavigate } from "react-router-dom";

function AddTaskPage() {
  const navigate = useNavigate();

  return (
    <div className="container form-page">
      <h2>Add New Task</h2>
      <TaskForm refreshTasks={() => navigate("/")} />
    </div>
  );
}

export default AddTaskPage;
