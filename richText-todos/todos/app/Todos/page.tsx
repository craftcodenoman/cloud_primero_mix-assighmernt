"use client";

import { useEffect, useState } from "react";
import { FaPlus, FaTrash, FaCheck } from "react-icons/fa";
import RichTextEditor from "../../components/rich-text-editor";

const API_BASE_URL = "http://localhost:8000/todos";

interface Task {
  id: number;
  name: string;
  details: string;
  status?: boolean;
}

function TodoApp() {
  const [newTask, setNewTask] = useState("");
  const [details, setDetails] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");
  const [editDetails, setEditDetails] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE_URL}/getAll`);
      if (!res.ok) throw new Error("Failed to fetch tasks");
      const data = await res.json();
      setTasks(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching tasks:", err);
      setError("Failed to load tasks. Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async () => {
    const trimmed = newTask.trim();
    if (!trimmed && !details.trim()) {
      setError("Task cannot be empty");
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE_URL}/addTodo`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmed, details: details }),
      });
      if (!res.ok) throw new Error("Failed to add task");
      setNewTask("");
      setDetails("");
      fetchTasks();
    } catch (err) {
      console.error("Error adding task:", err);
      setError("Failed to save task");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    setIsLoading(true);
    try {
      await fetch(`${API_BASE_URL}/${id}`, { method: "DELETE" });
      fetchTasks();
    } catch (err) {
      console.error("Error deleting task:", err);
      setError("Failed to delete task");
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleComplete = async (task: Task) => {
    setIsLoading(true);
    try {
      await fetch(`${API_BASE_URL}/${task.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: task.name,
          details: task.details,
          status: !task.status,
        }),
      });
      fetchTasks();
    } catch (err) {
      console.error("Error updating task:", err);
      setError("Failed to update task");
    } finally {
      setIsLoading(false);
    }
  };

  const startEditing = (task: Task) => {
    setEditingId(task.id);
    setEditText(task.name);
    setEditDetails(task.details || "");
  };

  const saveEdit = async (taskId: number) => {
    if (!editText.trim() && !editDetails.trim()) return;
    setIsLoading(true);
    try {
      await fetch(`${API_BASE_URL}/${taskId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: editText,
          details: editDetails,
        }),
      });
      setEditingId(null);
      setEditText("");
      setEditDetails("");
      fetchTasks();
    } catch (err) {
      console.error("Error updating task:", err);
      setError("Failed to update task");
    } finally {
      setIsLoading(false);
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
    setEditDetails("");
  };

  // Stats calculations
  const completedCount = tasks.filter((t) => t.status).length;
  const totalCount = tasks.length;
  const percentage =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navbar */}
      <nav className="w-full top-0 shadow-lg z-50 bg-[#162C17] flex items-center">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <div className="w-10 h-10 bg-gradient-to-br from-lime-400 to-green-500 rounded-lg flex items-center justify-center shadow-md">
              <FaCheck size={20} color="text-slate-900" />
            </div>
            <h1 className="text-4xl font-extrabold flex items-center bg-[#CEFF45] bg-clip-text text-transparent">
              TODOS
            </h1>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Error Message */}
        {error && (
          <div className="mb-4 p-4 bg-red-500/10 border border-red-500/50 rounded-lg flex items-center justify-between">
            <p className="text-red-400 text-sm">{error}</p>
            <button
              onClick={() => setError(null)}
              className="text-red-400 hover:text-red-300 text-xl"
            >
              ✕
            </button>
          </div>
        )}

        {/* Input Section */}
        <div className="bg-slate-800 p-1 rounded-xl mb-6 shadow-lg">
          <div className="bg-[#7EAC01] rounded-lg p-4 flex flex-col gap-3">
            {/* Rich Text Editor for details */}
            <RichTextEditor
              content={details}
              onChange={setDetails}
              placeholder="Write task details..."
              onEnter={handleSubmit}
            />

            {/* Title input with Enter key support */}
            <textarea
              placeholder="Enter task title..."
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  if (newTask.trim() || details.trim()) {
                    handleSubmit();
                  }
                }
              }}
              disabled={isLoading}
              rows={2}
              className="flex-1 w-full bg-slate-200 text-black rounded-lg px-4 py-3 placeholder-gray-800 focus:outline-none focus:ring-2 focus:ring-slate-800 resize-none disabled:opacity-50"
            />

            {/* Add Task Button */}
            <button
              onClick={handleSubmit}
              disabled={isLoading || (!newTask.trim() && !details.trim())}
              className="px-6 h-12 bg-[#CEFF45] text-black rounded-lg font-medium shadow-md flex items-center justify-center gap-2 hover:bg-lime-400 transition disabled:opacity-70"
            >
              <FaPlus size={18} />
              Add Task
            </button>
          </div>
        </div>

        {/* Tasks List */}
        <div className="space-y-4">
          {tasks.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 mx-auto mb-4 bg-slate-800 rounded-full flex items-center justify-center">
                <FaCheck size={20} color="#64748B" />
              </div>
              <p className="text-slate-400 text-lg">No tasks yet</p>
              <p className="text-slate-500 text-sm mt-2">
                Add your first task to get started!
              </p>
            </div>
          ) : (
            tasks.map((task) => (
              <div
                key={task.id}
                className={`bg-slate-800/50 border ${
                  task.status ? "border-lime-400/50" : "border-slate-700"
                } rounded-xl p-4 hover:border-lime-400/70 transition-all overflow-hidden`}
              >
                {editingId === task.id ? (
                  /* Edit Mode */
                  <div className="flex flex-col gap-3">
                    <input
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="w-full bg-slate-700 text-white rounded-lg px-3 py-2"
                      placeholder="Edit title..."
                    />
                    <RichTextEditor
                      content={editDetails}
                      onChange={setEditDetails}
                      placeholder="Edit details..."
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => saveEdit(task.id)}
                        className="px-4 py-2 bg-[#CEFF45] text-black rounded-lg font-medium"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="px-4 py-2 bg-slate-600 text-white rounded-lg"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Display Mode */
                  <div className="flex items-start gap-3 min-w-0">
                    {/* Checkbox */}
                    <button
                      onClick={() => handleToggleComplete(task)}
                      className={`w-6 h-6 mt-1 flex items-center justify-center rounded-full border flex-shrink-0 ${
                        task.status
                          ? "bg-lime-400 border-lime-400"
                          : "border-slate-500 hover:border-lime-300"
                      }`}
                    >
                      {task.status && <FaCheck size={12} color="black" />}
                    </button>

                    {/* Task Content - Fixed overflow */}
                    <div className="flex-1 min-w-0 overflow-hidden">
                      <h3
                        className={`text-lg font-semibold cursor-pointer break-words overflow-hidden ${
                          task.status
                            ? "text-slate-500 line-through"
                            : "text-lime-300"
                        }`}
                        onClick={() => !task.status && startEditing(task)}
                      >
                        {task.name}
                      </h3>

                      {task.details && (
                        <div
                          className="mt-2 text-slate-400 prose prose-invert max-w-none break-words overflow-hidden"
                          dangerouslySetInnerHTML={{ __html: task.details }}
                        />
                      )}
                    </div>

                    {/* Delete Button */}
                    <button
                      onClick={() => handleDelete(task.id)}
                      className="w-8 h-8 flex items-center justify-center bg-red-500 rounded-full text-white hover:bg-red-600 transition flex-shrink-0"
                    >
                      <FaTrash size={14} />
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
        {/* Footer Stats */}
        {tasks.length > 0 && (
          <div className="mt-8 p-6 bg-slate-800/30 rounded-lg border border-slate-700 text-center">
            {completedCount === totalCount ? (
              <p className="text-[#CEFF45] font-semibold text-lg">
                All tasks completed! Great job!
              </p>
            ) : (
              <>
                <p className="text-slate-400 text-sm mb-3">
                  <span className="text-lime-400 font-semibold text-xl">
                    {completedCount}
                  </span>{" "}
                  of{" "}
                  <span className="text-slate-300 font-semibold text-xl">
                    {totalCount}
                  </span>{" "}
                  tasks completed
                </p>
                <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-green-500 to-lime-400 h-2 transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default TodoApp;
