import { useEffect, useState } from "react";
import API from "../api";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  // FETCH TASKS
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ADD TASK
  const addTask = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/tasks", {
        title,
        description,
      });

      setTasks([...tasks, res.data]);

      setTitle("");
      setDescription("");
    } catch (err) {
      console.log(err);
    }
  };

  // DELETE TASK
  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      setTasks(tasks.filter((task) => task._id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  // START EDIT MODE
  const startEdit = (task) => {
    setEditingId(task._id);
    setTitle(task.title);
    setDescription(task.description);
  };

  // UPDATE TASK
  const updateTask = async (id) => {
    try {
      const res = await API.put(`/tasks/${id}`, {
        title,
        description,
      });

      setTasks(
        tasks.map((task) =>
          task._id === id ? res.data : task
        )
      );

      setEditingId(null);
      setTitle("");
      setDescription("");
    } catch (err) {
      console.log(err);
    }
  };

  // 🚀 LOGOUT FUNCTION (ADDED)
  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 p-6">

      {/* 🚀 LOGOUT BUTTON */}
      <button
        onClick={logout}
        className="bg-black text-white px-4 py-2 rounded mb-4 float-right"
      >
        Logout
      </button>

      <h1 className="text-3xl font-bold mb-6">
        My Tasks 🚀
      </h1>

      {/* ADD / UPDATE FORM */}
      <form
        onSubmit={editingId ? () => updateTask(editingId) : addTask}
        className="bg-white p-4 rounded-xl shadow mb-6"
      >
        <h2 className="text-xl font-bold mb-3">
          {editingId ? "Update Task" : "Add Task"}
        </h2>

        <input
          type="text"
          placeholder="Task Title"
          className="w-full border p-2 mb-2 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Task Description"
          className="w-full border p-2 mb-2 rounded"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button
          type="submit"
          className={`px-4 py-2 rounded text-white ${
            editingId ? "bg-green-600" : "bg-blue-600"
          }`}
        >
          {editingId ? "Update Task" : "Add Task"}
        </button>
      </form>

      {/* TASK LIST */}
      {tasks.length === 0 ? (
        <p>No tasks found</p>
      ) : (
        tasks.map((task) => (
          <div
            key={task._id}
            className="bg-white p-4 mb-3 rounded-xl shadow flex justify-between items-center hover:shadow-lg transition"
          >
            <div>
              <h2 className="text-xl font-semibold">
                {task.title}
              </h2>
              <p className="text-gray-600">
                {task.description}
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => startEdit(task)}
                className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
              >
                Edit
              </button>

              <button
                onClick={() => deleteTask(task._id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}