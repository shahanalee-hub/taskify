import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { FaTrash, FaEdit, FaCheck, FaSave, FaTimes } from "react-icons/fa";

export default function TaskCard({ task, onToggle, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const inputRef = useRef(null);

  useEffect(() => {
    if (editing && inputRef.current) inputRef.current.focus();
  }, [editing]);

  function saveEdit() {
    if (title.trim() === "") return;
    onUpdate({ title });
    setEditing(false);
  }

  const priorityColor =
    task.priority === "High"
      ? "bg-gradient-to-r from-red-500 to-pink-500"
      : task.priority === "Medium"
      ? "bg-gradient-to-r from-yellow-400 to-orange-400"
      : "bg-gradient-to-r from-green-400 to-emerald-500";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-white/10 dark:bg-white/5 backdrop-blur-xl border border-white/20 shadow-lg rounded-2xl relative overflow-hidden"
    >
      {task.completed && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute top-2 right-4 text-[10px] bg-green-500/70 text-white px-2 py-[2px] rounded-full font-semibold tracking-wide"
        >
          ✅ Completed
        </motion.span>
      )}

      <div className="flex items-start gap-4 w-full sm:w-auto">
        <button
          onClick={onToggle}
          className={`w-9 h-9 rounded-full flex items-center justify-center border-2 ${
            task.completed
              ? "bg-green-500 text-white border-green-500"
              : "bg-transparent border-white/40 text-white hover:bg-white/10"
          } transition-all duration-200`}
        >
          <FaCheck />
        </button>

        <div className="flex-1">
          {editing ? (
            <>
              <motion.input
                ref={inputRef}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="bg-white/10 dark:bg-white/5 p-2 rounded-md w-full outline-none border border-white/20 text-white placeholder-slate-400"
                placeholder="Edit task title..."
                whileFocus={{ scale: 1.01 }}
              />
              <div className="flex gap-2 mt-2">
                <button
                  onClick={saveEdit}
                  className="flex items-center gap-1 px-3 py-1 rounded-md bg-indigo-600 hover:bg-indigo-700 transition"
                >
                  <FaSave /> Save
                </button>
                <button
                  onClick={() => setEditing(false)}
                  className="flex items-center gap-1 px-3 py-1 rounded-md bg-white/10 hover:bg-white/20 transition"
                >
                  <FaTimes /> Cancel
                </button>
              </div>
            </>
          ) : (
            <>
              <h3
                className={`text-lg font-semibold ${
                  task.completed ? "line-through text-slate-400" : "text-white"
                }`}
              >
                {task.title}
              </h3>
              {task.desc && <p className="text-sm text-slate-300 mt-1">{task.desc}</p>}
              <div className="flex items-center gap-3 mt-2 text-xs text-slate-400">
                {task.due && <span>🕓 Due: {task.due}</span>}
                <span
                  className={`px-2 py-[3px] rounded text-white text-[11px] ${priorityColor}`}
                >
                  {task.priority}
                </span>
              </div>
            </>
          )}
        </div>
      </div>

      {!editing && (
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <button
            onClick={() => setEditing(v => !v)}
            className="p-2 rounded-md bg-white/10 hover:bg-indigo-600/70 text-white transition"
          >
            <FaEdit />
          </button>
          <button
            onClick={onDelete}
            className="p-2 rounded-md bg-white/10 hover:bg-red-500/70 text-white transition"
          >
            <FaTrash />
          </button>
        </div>
      )}
    </motion.div>
  );
}
