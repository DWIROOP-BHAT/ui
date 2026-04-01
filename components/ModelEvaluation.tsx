"use client";

import { motion } from "framer-motion";

const models = [
  {
    name: "GPT-4 Turbo",
    cost: "$0.030",
    latency: "1.2s",
    score: "89",
  },
  {
    name: "Claude 3.5",
    cost: "$0.015",
    latency: "480ms",
    score: "96",
    highlight: true,
  },
  {
    name: "Llama 3",
    cost: "$0.008",
    latency: "320ms",
    score: "82",
  },
];

export default function ModelEvaluation() {
  return (
    <section className="py-32 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-5xl font-semibold text-center mb-16">
        Real-time Model Evaluation
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {models.map((m, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className={`
              p-6 rounded-2xl border
              bg-white/5 backdrop-blur-xl
              transition
              ${
                m.highlight
                  ? "border-purple-500 shadow-[0_0_40px_rgba(168,85,247,0.4)]"
                  : "border-white/10"
              }
            `}
          >
            <h3 className="text-xl font-medium">{m.name}</h3>

            <div className="mt-4 text-sm text-gray-400 space-y-2">
              <p>Cost: <span className="text-white">{m.cost}</span></p>
              <p>Latency: <span className="text-white">{m.latency}</span></p>
              <p>Score: <span className="text-white">{m.score}/100</span></p>
            </div>

            {m.highlight && (
              <div className="mt-4 text-xs text-purple-400">
                Selected Best Model
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}