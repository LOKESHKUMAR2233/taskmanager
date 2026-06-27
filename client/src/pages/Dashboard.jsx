import { useEffect, useState } from "react";
import API from "../api/api";
import TaskForm from "../components/TaskForm";
import Navbar from "../components/Navbar";
import toast from "react-hot-toast";
import {
  Trash2,
  CheckCircle2,
  Clock,
  ListTodo,
} from "lucide-react";

function Dashboard() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      toast.error("Failed to load tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      toast.success("Task deleted");
      fetchTasks();
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* NAVBAR */}
      <Navbar />

      {/* HEADER */}
      <div className="text-center py-10">
        <div className="flex items-center justify-center gap-2 mb-2">
          <ListTodo className="text-indigo-600" />
          <h1 className="text-4xl font-bold text-gray-800">
            Task Dashboard
          </h1>
        </div>

        <p className="text-gray-500">
          Manage your tasks like a pro
        </p>
      </div>

      {/* TASK FORM */}
      <div className="max-w-2xl mx-auto mb-10">
        <TaskForm refresh={fetchTasks} />
      </div>

      {/* TASK GRID */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">

        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-lg transition"
          >

            {/* TITLE */}
            <div className="flex items-center gap-2 mb-3">

              {task.status === "completed" ? (
                <CheckCircle2 className="text-green-500" />
              ) : (
                <Clock className="text-yellow-500" />
              )}

              <h3 className="text-lg font-semibold text-gray-800">
                {task.title}
              </h3>

            </div>

            {/* DESCRIPTION */}
            <p className="text-gray-500 mb-4">
              {task.description}
            </p>

            {/* STATUS BADGE */}
            <span
              className={`text-xs px-3 py-1 rounded-full font-medium ${
                task.status === "completed"
                  ? "bg-green-100 text-green-600"
                  : "bg-yellow-100 text-yellow-600"
              }`}
            >
              {task.status}
            </span>

            {/* DELETE BUTTON */}
            <button
              onClick={() => deleteTask(task.id)}
              className="mt-4 flex items-center justify-center gap-2 w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition"
            >
              <Trash2 size={18} />
              Delete
            </button>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;