import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [due, setDue] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    const newTask = {
      id: uuidv4(),
      title: title.trim(),
      desc: desc.trim(),
      priority,
      due: due || null,
      completed: false,
      createdAt: Date.now(),
    };
    onAdd(newTask);
    setTitle("");
    setDesc("");
    setPriority("Medium");
    setDue("");
  }

  return (
    <form
      onSubmit={submit}
      className="bg-white/10 dark:bg-white/5 backdrop-blur-lg rounded-2xl p-4 grid gap-3 shadow-lg"
    >
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Task title"
        className="p-3 rounded-lg bg-white/5 placeholder:text-slate-400 focus:outline-none text-slate-900 dark:text-white"
      />
      <textarea
        value={desc}
        onChange={e => setDesc(e.target.value)}
        placeholder="Short description (optional)"
        className="p-3 rounded-lg bg-white/5 placeholder:text-slate-400 focus:outline-none text-slate-900 dark:text-white"
        rows={2}
      />
      <div className="flex gap-3 flex-wrap items-center">
        <select
          value={priority}
          onChange={e => setPriority(e.target.value)}
          className="p-2 rounded-lg bg-white/5 dark:bg-white/10 text-slate-900 dark:text-white"
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
        <input
          type="date"
          value={due}
          onChange={e => setDue(e.target.value)}
          className="p-2 rounded-lg bg-white/5 dark:bg-white/10 text-slate-900 dark:text-white"
        />
        <button
          type="submit"
          className="ml-auto px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-sky-500 hover:scale-[1.02] transition-transform text-white font-semibold"
        >
          Add Task
        </button>
      </div>
    </form>
  );
}
