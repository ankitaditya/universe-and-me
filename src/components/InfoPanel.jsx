import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SparklesIcon } from "@heroicons/react/24/outline";

export default function InfoPanel({ node, onClose, onAskAI }) {
  return (
    <AnimatePresence>
      {node && (
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 24 }}
          className="relative bg-surface/90 rounded-xl shadow-cosmic p-6 border border-border backdrop-blur-md mb-4"
          role="dialog"
          aria-modal="true"
        >
          <button
            className="absolute top-3 right-3 text-textSecondary hover:text-error focus:text-error focus:outline-none"
            onClick={onClose}
            aria-label="Close info panel"
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="6" y1="6" x2="18" y2="18"/>
              <line x1="6" y1="18" x2="18" y2="6"/>
            </svg>
          </button>
          <h2 className="font-serif text-3xl text-primary mb-2">{node.name}</h2>
          <p className="text-textSecondary text-lg mb-4">{node.description}</p>
          {node.children && node.children.length > 0 && (
            <div>
              <h3 className="font-semibold text-lg text-secondary mb-1">Subtopics:</h3>
              <ul className="list-disc list-inside text-textSecondary">
                {node.children.map(child => (
                  <li key={child.name}>{child.name}</li>
                ))}
              </ul>
            </div>
          )}
          <button
            className="mt-4 flex items-center gap-2 bg-accent text-white px-4 py-2 rounded-lg shadow hover:bg-primary transition font-semibold"
            onClick={onAskAI}
            aria-label="Ask AI about this topic"
          >
            <SparklesIcon className="w-5 h-5" />
            Ask AI about this
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
