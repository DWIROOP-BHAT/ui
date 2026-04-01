"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";

export default function Home() {
  return (
    <div className="h-screen w-full bg-slate-900 text-white flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Floating Navbar */}
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="absolute top-6 flex items-center justify-between w-[80%] px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg"
      >
        {/* Left Menu */}
        <div className="flex gap-6 text-sm text-gray-300">
          <button className="hover:text-white transition">Models</button>
          <button className="hover:text-white transition">Analytics</button>
          <button className="hover:text-white transition">Logs</button>
        </div>

        {/* Right Title */}
        <div className="text-lg font-semibold tracking-wide">
          PromptOps
        </div>
      </motion.div>

      {/* Center Content */}
      <div className="w-full flex flex-col items-center justify-center gap-6 px-4">
        
        <h1 className="text-4xl font-semibold text-gray-200 text-center">
          Intelligent AI Router
        </h1>

        {/* Input Box */}
        <div className="w-full max-w-2xl flex items-center gap-3 px-5 py-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg">
          <Search className="text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Ask anything..."
            className="w-full bg-transparent outline-none text-gray-200 placeholder-gray-400"
          />
        </div>

      </div>
    </div>
  );
}