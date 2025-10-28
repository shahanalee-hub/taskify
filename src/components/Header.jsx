import React from "react";
import { motion } from "framer-motion";
import { FaSun, FaMoon } from "react-icons/fa";

export default function Header({ dark, setDark }) {
  return (
    <header className="py-6 flex items-center justify-between">
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-extrabold bg-gradient-to-r from-indigo-400 to-sky-400 bg-clip-text text-transparent"
      >
        Taskify
      </motion.h1>

      <button
        onClick={() => setDark(!dark)}
        className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
      >
        {dark ? <FaSun className="text-yellow-400" /> : <FaMoon className="text-indigo-500" />}
      </button>
    </header>
  );
}
