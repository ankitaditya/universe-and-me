import React, { useState } from "react";
import { ChevronDownIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

function TreeNode({ node, selectedNode, onSelect, searchTerm, depth = 0 }) {
  const [open, setOpen] = useState(depth < 1); // Root open by default

  // Highlight if matches search
  const isMatch = searchTerm && node.name.toLowerCase().includes(searchTerm.toLowerCase());

  return (
    <div className="pl-2">
      <div
        className={`flex items-center gap-1 py-1 px-2 rounded-lg cursor-pointer transition
          ${selectedNode?.name === node.name ? "bg-primary/20 text-primary font-bold" : ""}
          ${isMatch ? "ring-2 ring-accent" : ""}
          hover:bg-surface/80 focus:bg-surface/90`}
        tabIndex={0}
        aria-label={node.name}
        onClick={() => onSelect(node)}
        onKeyDown={e => (e.key === "Enter" || e.key === " ") && onSelect(node)}
        style={{ marginLeft: depth * 8 }}
      >
        {node.children && node.children.length > 0 ? (
          <button
            className="mr-1 focus:outline-none"
            aria-label={open ? "Collapse" : "Expand"}
            onClick={e => {
              e.stopPropagation();
              setOpen(o => !o);
            }}
            tabIndex={-1}
          >
            {open ? (
              <ChevronDownIcon className="w-4 h-4 text-secondary" />
            ) : (
              <ChevronRightIcon className="w-4 h-4 text-secondary" />
            )}
          </button>
        ) : (
          <span className="w-4 h-4 inline-block" />
        )}
        <span>{node.name}</span>
      </div>
      {open && node.children && (
        <div>
          {node.children.map(child => (
            <TreeNode
              key={child.name}
              node={child}
              selectedNode={selectedNode}
              onSelect={onSelect}
              searchTerm={searchTerm}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function SidebarTree({ data, selectedNode, onSelect, searchTerm }) {
  return (
    <nav
      className="bg-surface/90 rounded-xl shadow-cosmic p-4 border border-border overflow-y-auto max-h-[calc(100vh-180px)]"
      aria-label="Knowledge Tree Navigation"
    >
      <h2 className="font-serif text-2xl text-primary mb-2">Hierarchy</h2>
      <TreeNode
        node={data}
        selectedNode={selectedNode}
        onSelect={onSelect}
        searchTerm={searchTerm}
      />
    </nav>
  );
}
