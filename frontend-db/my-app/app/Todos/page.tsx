// "use client";
// // MY old todos
// import { icons } from "lucide-react";

// import { useEffect, useState } from "react";
// import axios from "axios";
// import { ImPlus } from "react-icons/im";
// import { MdOutlineEdit, MdDelete, } from "react-icons/md";

// function TodoApp() {
//   const [newTask, setNewTask] = useState("");
//   const [tasks, setTasks] = useState<any[]>([]);
//   const [editId, setEditId] = useState<number | null>(null);

//   // Step 1: Load tasks from API
//   useEffect(() => {
//     fetchTasks();
//   }, []);

//   const fetchTasks = async () => {
//     try {
//       const res = await axios.get("http://localhost:8000/todo/getAll");
//       console.log(" Backend Response:", res.data);

//       if (Array.isArray(res.data)) {
//         setTasks(res.data); // agar array hai to use karo
//       } else {
//         setTasks([]); // agar object (error) mila to empty array
//       }
//     } catch (err) {
//       console.error("Error fetching todos:", err);
//       setTasks([]); // error case me bhi safe array
//     }
//   };

//   // ✅ Step 2: Add / Update Task
//   const addTask = async () => {
//     if (newTask.trim() === "") return;

//     try {
//       if (editId !== null) {
//         // Update Task
//         await axios.put(`http://localhost:8000/todo/${editId}`, {
//           name: newTask,
//         });
//       } else {
//         // Add Task
//         await axios.post("http://localhost:8000/todo/addTodo", {
//           name: newTask,
//         });
//       }

//       setNewTask("");
//       setEditId(null);
//       fetchTasks();
//     } catch (err) {
//       console.error("Error saving task:", err);
//     }
//   };

//   // ✅ Step 3: Delete Task
//   const deleteTask = async (id: number) => {
//     try {
//       await axios.delete(`http://localhost:8000/todo/${id}`);
//       fetchTasks();
//     } catch (err) {
//       console.error("Error deleting task:", err);
//     }
//   };

//   // ✅ Step 4: Edit Task
//   const editTask = (task: any) => {
//     setNewTask(task.name);
//     setEditId(task.id);
//   };

//   return (
//     <div className="w-full min-h-screen bg-[#020817] flex flex-col items-center px-4">
//       {/* Header */}
//       <div className="w-full max-w-2xl mx-auto h-18 mt-14 bg-[#162C17] rounded-lg flex items-center">
//         <h1 className="w-full max-w-2xl mx-auto ml-6 text-4xl text-[#CEFF45] font-extrabold">
//           TODO
//         </h1>
//       </div>

//       {/* Input Box */}
//       <div className="w-full max-w-2xl mx-auto bg-[#7EAC01] h-24 mt-4 flex flex-wrap md:flex-nowrap items-center rounded-lg p-4 gap-3">
//         <input
//           type="text"
//           placeholder="Type Your Task Here...."
//           value={newTask}
//           onChange={(e) => setNewTask(e.target.value)}
//           className="flex-1 min-w-[200px] md:w-[400px] h-16 bg-gray-100 text-black rounded-full font-semibold px-4"
//         />

//         <button
//           onClick={addTask}
//           className="w-12 h-12 bg-[#162C17] text-white rounded-lg shadow hover:bg-[#CFF46] flex items-center justify-center"
//         >
//           <ImPlus size={24} />
//         </button>

//       </div>

//       {/* Tasks List */}
//       {tasks.length > 0 ? (
//         tasks.map((task) => (

//           <div
//             key={task.id}
//             className="w-full max-w-2xl mx-auto h-18 mt-3 bg-[#162C17] rounded-lg flex items-center justify-between px-4"
//           >

//                              <span className="text-2xl text-[#CEFF45] font-semibold ">
//               {task.name}

//             </span>

//             <div className="flex gap-3">
//               {/* Edit Button */}
//               <span
//                 onClick={() => editTask(task)}
//                 className="w-10 h-10 flex items-center justify-center bg-[#7EAC01] hover:bg-[#CFFF46] rounded-lg text-white cursor-pointer"
//               >
//                 <MdOutlineEdit size={24} />
//               </span>

//               {/* Delete Button */}
//               <span
//                 onClick={() => deleteTask(task.id)}
//                 className="w-10 h-10 flex items-center justify-center bg-[#7EAC01] hover:bg-red-500 rounded-lg text-white cursor-pointer"
//               >
//                 <MdDelete size={20} />
//               </span>
//             </div>
//           </div>
//         ))
//       ) : (
//         <p className="text-gray-100 mt-4">No tasks found</p>
//       )}
//     </div>
//   );
// }

// export default TodoApp;

"use client";

import { useEffect, useState } from "react";
import { FaPlus, FaTrash, FaCheck } from "react-icons/fa";

const API_BASE_URL = "http://localhost:8000/todos";

function TodoApp() {
  const [newTask, setNewTask] = useState("");
  interface Task {
    id: number;
    name: string;
    status?: boolean;
  }
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  // Fetch all tasks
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

  // Add new task
  const handleSubmit = async () => {
    const trimmed = newTask.trim();
    if (!trimmed) {
      setError("Task cannot be empty");
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE_URL}/addTodo`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmed }),
      });
      if (!res.ok) throw new Error("Failed to add task");
      setNewTask("");
      fetchTasks();
    } catch (err) {
      console.error("Error adding task:", err);
      setError("Failed to save task");
    } finally {
      setIsLoading(false);
    }
  };

  // Delete task
  const handleDelete = async (id: number) => {
    setIsLoading(true);
    try {
      await fetch(`${API_BASE_URL}/${id}`, { method: "DELETE" });
      fetchTasks();
    } catch (err) {
      console.error("Error deleting task:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Toggle Complete
  const handleToggleComplete = async (task: Task) => {
    setIsLoading(true);
    try {
      await fetch(`${API_BASE_URL}/${task.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: task.name,
          status: !task.status,
        }),
      });
      fetchTasks();
    } catch (err) {
      console.error("Error updating task:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Start editing task
  const startEditing = (task: Task) => {
    setEditingId(task.id);
    setEditText(task.name);
  };

  // Save edited task
  const saveEdit = async (taskId: number) => {
    const trimmed = editText.trim();
    if (!trimmed) {
      setError("Task cannot be empty");
      return;
    }

    setIsLoading(true);
    try {
      await fetch(`${API_BASE_URL}/${taskId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmed }),
      });
      setEditingId(null);
      setEditText("");
      fetchTasks();
    } catch (err) {
      console.error("Error updating task:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  // Enter key support  ONLY ENTER WORKING
  // const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
  //   if (e.key === "Enter" && !isLoading) {
  //     handleSubmit();
  //   }
  // };

  // Enter key support (updated)  -->  Shift + Enter = allow newline (do nothing)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      // ✅ Just Enter = Submit task
      e.preventDefault(); // prevent newline
      if (!isLoading) handleSubmit();
    }
    // ✅ Shift + Enter = allow newline (do nothing)
  };

  // Stats
  const completedCount = tasks.filter((t) => t.status).length;
  const totalCount = tasks.length;
  const percentage =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navbar */}
      <nav className="w-full top-0 shadow-lg z-50 bg-[#162C17] flex items-center ">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <div className="w-10 h-10 bg-gradient-to-br from-lime-400 to-green-500 rounded-lg flex items-center justify-center shadow-md">
              <FaCheck className="w-5 h-5 text-slate-900" />
            </div>

            <h1 className="text-4xl font-extrabold flex items-center bg-[#CEFF45] bg-clip-text text-transparent">
              TODOS
            </h1>
          </div>
          {/* <button
            onClick={fetchTasks}
            disabled={isLoading}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-sm transition-colors disabled:opacity-50"
          >
            {isLoading ? "Loading..." : "Refresh"}
          </button> */}
        </div>
      </nav>

      {/* Main */}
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
          <div className="  bg-[#7EAC01] rounded-lg p-4 flex flex-col sm:flex-row gap-3">
            <textarea
              placeholder="Type Your Task Here...."
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isLoading}
              rows={2}
              className="flex-1 min-h-[3rem] max-h-32 bg-slate-200 text-black rounded-lg px-4 py-3 placeholder-gray-800 focus:outline-none focus:ring-2 focus:ring-slate-800 disabled:opacity-50 resize-none overflow-y-auto"
            />
            <button
              onClick={handleSubmit}
              disabled={isLoading || !newTask.trim()}
              className="px-6 h-12 bg-gradient-to-r bg-[#CEFF45] text-black rounded-lg font-medium shadow-md flex items-center justify-center gap-2 disabled:opacity-80 disabled:cursor-not-allowed"
            >
              <FaPlus className="w-5 h-5" />
              Add
            </button>
          </div>
        </div>

        {/* Tasks List */}
        <div className="space-y-3">
          {tasks.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 mx-auto mb-4 bg-slate-800 rounded-full flex items-center justify-center">
                <FaCheck className="w-10 h-10 text-slate-600" />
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
                  task.status ? "border-green-500/30" : "border-slate-700"
                } rounded-xl p-4 flex items-center gap-3 hover:border-lime-400/50 transition-all ${
                  task.status ? "opacity-75" : ""
                }`}
              >
                {/* Checkbox */}
                <button
                  onClick={() => handleToggleComplete(task)}
                  disabled={isLoading}
                  className={`flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full border-2 transition ${
                    task.status
                      ? "bg-[#CEFF45]"
                      : "border-slate-600 hover:border-blue-400"
                  } disabled:opacity-50`}
                >
                  {task.status && (
                    <FaCheck className="w-3.5 h-3.5 text-black" />
                  )}
                </button>

                {/* Task Name - Editable */}
                {editingId === task.id ? (
                  <div className="flex-1 flex gap-2">
                    <textarea
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          saveEdit(task.id);
                        }
                        if (e.key === "Escape") {
                          cancelEdit();
                        }
                      }}
                      rows={1}
                      className="flex-1 min-h-[2.5rem] bg-slate-700 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-bg-[#CEFF45] resize-none overflow-y-auto"
                      autoFocus
                    />
                    <button
                      onClick={() => saveEdit(task.id)}
                      className="px-4 py-2 bg-[#CEFF45] hover:bg-[#162C17] text-black rounded-lg text-sm font-medium"
                    >
                      Save
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="px-4 py-2 bg-slate-600 hover:bg-slate-500 text-white rounded-lg text-sm font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <span
                    onClick={() => !task.status && startEditing(task)}
                    className={`flex-1 text-lg break-words whitespace-pre-wrap overflow-hidden cursor-pointer ${
                      task.status
                        ? "text-slate-500 line-through"
                        : "text-slate-200 hover:text-lime-400"
                    }`}
                  >
                    {task.name}
                  </span>
                )}

                {/* Delete Button */}
                <button
                  onClick={() => handleDelete(task.id)}
                  disabled={isLoading}
                  className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-red-500 rounded-lg text-white transition-colors disabled:opacity-50"
                >
                  <FaTrash className="w-5 h-5" />
                </button>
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
                  ></div>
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


