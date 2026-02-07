import { useEffect, useState } from "react";
import { getTaskById } from "../services/api";
import { useParams, useNavigate } from "react-router-dom";
import TaskForm from "../components/TaskForm";

function EditTaskPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);

  useEffect(() => {
    const fetchTask = async () => {
      const res = await getTaskById(id);
      setTask(res.data);
    };
    fetchTask();
  }, [id]);

  if (!task) return <p style={{ textAlign: 'center', color: 'white', marginTop: '50px' }}>Loading...</p>;

  return (
    <div className="container form-page">
      <h2>Edit Task</h2>
      <TaskForm
        existingTask={task}
        refreshTasks={() => navigate("/")}
      />
    </div>
  );
}

export default EditTaskPage;
