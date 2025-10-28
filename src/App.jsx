  import React, { useEffect, useState } from "react";
  import Header from "./components/Header";
  import TaskForm from "./components/TaskForm";
  import TaskCard from "./components/TaskCard";
  import Footer from "./components/Footer";
  import { AnimatePresence, motion } from "framer-motion";
  import confetti from "canvas-confetti";

  const LOCAL_KEY = "taskify.tasks.v1";

  export default function App() {
    const [tasks, setTasks] = useState(() => {
      try {
        const raw = localStorage.getItem(LOCAL_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch {
        return [];
      }
    });

    const [dark, setDark] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [filterPriority, setFilterPriority] = useState("All");

    // Save to localStorage
    useEffect(() => {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(tasks));
    }, [tasks]);

    // Toggle theme on <body>
    useEffect(() => {
      if (dark) document.body.classList.add("dark");
      else document.body.classList.remove("dark");
    }, [dark]);

    // 🎉 Confetti when task completed
    function handleToggle(task) {
      const updated = { ...task, completed: !task.completed };
      setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)));
      if (!task.completed) {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.7 },
        });
      }
    }

    function addTask(newTask) {
      setTasks((prev) => [newTask, ...prev]);
    }

    function updateTask(id, updated) {
      setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updated } : t)));
    }

    function deleteTask(id) {
      setTasks((prev) => prev.filter((t) => t.id !== id));
    }

    // 📊 Progress bar
    const completedCount = tasks.filter((t) => t.completed).length;
    const percent = tasks.length ? (completedCount / tasks.length) * 100 : 0;

    // 🔍 Filter + Search Logic
    const filteredTasks = tasks.filter((task) => {
      const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPriority = filterPriority === "All" || task.priority === filterPriority;
      return matchesSearch && matchesPriority;
    });

    return (
      <div className="min-h-screen flex flex-col items-center p-6 transition-all duration-700">
        <div className="w-full max-w-3xl">
          <Header dark={dark} setDark={setDark} />

          {/* 📊 Progress bar */}
          <div className="w-full bg-white/20 dark:bg-white/10 rounded-full h-3 mt-3 overflow-hidden">
            <motion.div
              layout
              style={{ width: `${percent}%` }}
              className="h-3 bg-gradient-to-r from-green-400 to-sky-400"
            />
          </div>

          <TaskForm onAdd={addTask} />

          {/* 🔍 Search + Filter Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mt-8 mb-6">
            <input
              type="text"
              placeholder="🔍 Search tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full sm:w-1/2 px-4 py-2 rounded-lg bg-white/10 backdrop-blur-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="w-full sm:w-1/3 px-4 py-2 rounded-lg bg-white/10 backdrop-blur-md text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="All">All Priorities</option>
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
            </select>
          </div>

          {/* 🧾 Task List */}
          <motion.div layout className="mt-4 grid gap-4">
            <AnimatePresence>
              {filteredTasks.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-center text-slate-500 dark:text-slate-300 py-8"
                >
                  ✨ No matching tasks found!
                </motion.div>
              ) : (
                filteredTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onToggle={() => handleToggle(task)}
                    onDelete={() => deleteTask(task.id)}
                    onUpdate={(upd) => updateTask(task.id, upd)}
                  />
                ))
              )}
            </AnimatePresence>
          </motion.div>

          <Footer />
        </div>
      </div>
    );
  }
