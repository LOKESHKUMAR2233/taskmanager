import { useState } from "react";
import API from "../api/api";
import toast from "react-hot-toast";
import { PlusCircle } from "lucide-react";

function TaskForm({ refresh }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const addTask = async () => {
    if (!title || !description) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      await API.post("/tasks", { title, description });

      toast.success("Task created successfully");

      setTitle("");
      setDescription("");

      refresh();
    } catch (err) {
      toast.error("Failed to add task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg">

      {/* TITLE */}
      <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center flex items-center justify-center gap-2">
        <PlusCircle className="text-indigo-600" />
        Add New Task
      </h3>

      {/* TITLE INPUT */}
      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-3 mb-4 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none"
      />

      {/* DESCRIPTION INPUT */}
      <textarea
        placeholder="Task Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows="3"
        className="w-full p-3 mb-4 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
      />

      {/* BUTTON */}
      <button
        onClick={addTask}
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50"
      >
        {loading ? "Creating..." : "Add Task"}
        <PlusCircle size={18} />
      </button>
    </div>
  );
}

export default TaskForm;