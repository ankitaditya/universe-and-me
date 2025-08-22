import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SparklesIcon, XMarkIcon } from "@heroicons/react/24/outline";

// Placeholder for AI API call
async function askAI({ node, prompt }) {
  // In production, connect to OpenAI or similar API
  // For now, return a mock response
  return `AI Response for "${node?.name}":\n\n${prompt}\n\n(This is a placeholder. Connect your OpenAI API key for real answers.)`;
}

const SUGGESTIONS = [
  "Summarize this topic",
  "Explain like I'm 5",
  "Why is this important?",
  "Quiz me on this",
  "Suggest related topics"
];

export default function AIPanel({ node, open, onClose }) {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  if (!open || !node) return null;

  async function handleAsk(e) {
    e.preventDefault();
    setLoading(true);
    setResponse("");
    const res = await askAI({ node, prompt: input });
    setResponse(res);
    setLoading(false);
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: 80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 80, opacity: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 24 }}
        className="fixed top-8 right-8 w-[380px] max-w-[95vw] z-40 bg-surface/95 rounded-xl shadow-cosmic p-6 border border-border backdrop-blur-md"
        role="dialog"
        aria-modal="true"
      >
        <button
          className="absolute top-3 right-3 text-textSecondary hover:text-error focus:text-error focus:outline-none"
          onClick={onClose}
          aria-label="Close AI panel"
        >
          <XMarkIcon className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-2 mb-2">
          <SparklesIcon className="w-6 h-6 text-accent" />
          <h2 className="font-serif text-2xl text-accent">AI Assistant</h2>
        </div>
        <p className="text-textSecondary mb-2">
          Ask anything about <span className="text-primary font-bold">{node.name}</span>!
        </p>
        <form onSubmit={handleAsk} className="flex gap-2 mb-2">
          <input
            className="flex-1 rounded-lg bg-background border border-border px-3 py-2 text-text focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Type your question…"
            value={input}
            onChange={e => setInput(e.target.value)}
            disabled={loading}
            aria-label="Ask AI"
          />
          <button
            type="submit"
            className="bg-primary text-white rounded-lg px-4 py-2 font-semibold shadow hover:bg-secondary transition"
            disabled={loading || !input.trim()}
          >
            {loading ? "Asking…" : "Ask"}
          </button>
        </form>
        <div className="flex flex-wrap gap-2 mb-2">
          {SUGGESTIONS.map(s => (
            <button
              key={s}
              className="bg-surface border border-border rounded-full px-3 py-1 text-sm text-textSecondary hover:bg-primary/20 transition"
              onClick={() => setInput(s)}
              type="button"
              tabIndex={0}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="min-h-[80px] mt-2">
          {loading && <div className="text-secondary animate-pulse">Thinking…</div>}
          {response && (
            <pre className="whitespace-pre-wrap text-textSecondary bg-background rounded-lg p-3 mt-2 border border-border">
              {response}
            </pre>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
