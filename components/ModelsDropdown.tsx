"use client";

import { motion } from "framer-motion";

const models = [
  "Llama 3 8B",
  "Llama 3 70B",
  "Mistral 7B",
  "Gemma 7B",
  "Claude Haiku",
  "Claude Sonnet",
  "GPT-4o",
  "GPT-3.5 Turbo",
];

export default function ModelsDropdown({
  close,
}: {
  close: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-40 flex items-start justify-center pt-24"
      onClick={close}
    >
      {/* BACKDROP */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      {/* PANEL */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="
          relative z-50
          w-[90%] max-w-3xl
          p-6 rounded-2xl
          bg-[#020617]/90 backdrop-blur-xl
          border border-white/10
          shadow-2xl
        "
      >
        <h2 className="text-lg font-semibold mb-6 text-white">
          Models
        </h2>

        {/* GRID */}
        <div className="grid grid-cols-2 gap-4">
          {models.map((model) => (
            <motion.div
              key={model}
              whileHover={{ scale: 1.03 }}
              className="
                p-4 rounded-xl
                bg-white/5 border border-white/10
                hover:bg-white/10
                transition cursor-pointer
              "
              onClick={() => alert(`Open ${model} details`)}
            >
              <p className="font-medium text-white">{model}</p>
              <p className="text-xs text-gray-400 mt-1">
                View capabilities →
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}