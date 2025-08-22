import React from "react";
import { ChevronRightIcon } from "@heroicons/react/24/solid";

export default function Breadcrumbs({ path, onSelect }) {
  return (
    <nav className="flex items-center gap-2 text-textSecondary text-lg font-medium py-2 px-4" aria-label="Breadcrumb">
      {path.map((node, i) => (
        <span key={node.id} className="flex items-center">
          <button
            className={`hover:text-primary focus:text-primary focus:outline-none transition font-semibold ${i === path.length - 1 ? "text-text" : ""}`}
            onClick={() => onSelect(node)}
            aria-current={i === path.length - 1 ? "page" : undefined}
          >
            {node.name}
          </button>
          {i < path.length - 1 && (
            <ChevronRightIcon className="w-5 h-5 mx-1 text-border" />
          )}
        </span>
      ))}
    </nav>
  );
}
