import React, { useState, useMemo } from "react";
import { universeTree } from "./data/universeTree";
import Starfield from "./components/Starfield";
import NodeGraph from "./components/NodeGraph";
import SearchBar from "./components/SearchBar";
import Breadcrumbs from "./components/Breadcrumbs";
import InfoPanel from "./components/InfoPanel";
import SidebarTree from "./components/SidebarTree";
import AIPanel from "./components/AIPanel";

function findNodePath(node, targetId, path = []) {
  if (node.name === targetId) return [...path, node];
  if (node.children) {
    for (let child of node.children) {
      const result = findNodePath(child, targetId, [...path, node]);
      if (result) return result;
    }
  }
  return null;
}

export default function App() {
  const [selectedNode, setSelectedNode] = useState(universeTree);
  const [searchTerm, setSearchTerm] = useState("");
  const [infoNode, setInfoNode] = useState(null);
  const [aiPanelOpen, setAIPanelOpen] = useState(false);

  // Breadcrumbs path
  const path = useMemo(() => {
    return findNodePath(universeTree, selectedNode.name) || [universeTree];
  }, [selectedNode]);

  // Handle node selection
  function handleSelect(node) {
    setSelectedNode(node);
    setInfoNode(node);
    setAIPanelOpen(false);
  }

  // Handle search
  function handleSearch(term) {
    setSearchTerm(term);
    if (term.trim() === "") {
      setSelectedNode(universeTree);
    } else {
      // Find first matching node
      function searchTree(node) {
        if (node.name.toLowerCase().includes(term.toLowerCase())) return node;
        if (node.children) {
          for (let child of node.children) {
            const found = searchTree(child);
            if (found) return found;
          }
        }
        return null;
      }
      const found = searchTree(universeTree);
      if (found) setSelectedNode(found);
    }
  }

  return (
    <div className="relative min-h-screen flex flex-col bg-background overflow-x-hidden font-sans">
      <Starfield />
      {/* Cosmic Header */}
      <header className="w-full pt-12 pb-6 flex flex-col items-center z-20 relative">
        <div className="absolute inset-0 pointer-events-none">
          {/* Parallax cosmic SVG/Canvas could go here */}
        </div>
        <h1 className="font-serif text-6xl md:text-7xl text-primary drop-shadow-cosmic mb-2 text-center animate-fade-in tracking-tight">
          Universe Knowledge Tree
        </h1>
        <p className="text-textSecondary text-xl max-w-2xl text-center mb-6">
          Explore, learn, and ask AI about the universe. Navigate hierarchically, search, and get instant explanations, summaries, and quizzes.
        </p>
        <SearchBar value={searchTerm} onChange={handleSearch} />
      </header>
      {/* Main Layout */}
      <div className="flex flex-1 w-full max-w-[1800px] mx-auto z-10 gap-4 px-2 md:px-8">
        {/* Sidebar: Hierarchical Tree */}
        <aside className="hidden md:block w-[320px] shrink-0">
          <SidebarTree
            data={universeTree}
            selectedNode={selectedNode}
            onSelect={handleSelect}
            searchTerm={searchTerm}
          />
        </aside>
        {/* Center: Graph + Breadcrumbs */}
        <main className="flex-1 flex flex-col items-center">
          <Breadcrumbs path={path} onSelect={handleSelect} />
          <NodeGraph
            data={selectedNode}
            onSelect={node => {
              setSelectedNode(node);
              setInfoNode(node);
              setAIPanelOpen(false);
            }}
            selectedNode={infoNode}
            searchTerm={searchTerm}
          />
        </main>
        {/* Info/AI Panel */}
        <section className="w-[380px] max-w-[95vw] shrink-0 relative">
          <InfoPanel
            node={infoNode}
            onClose={() => setInfoNode(null)}
            onAskAI={() => setAIPanelOpen(true)}
          />
          <AIPanel
            node={infoNode}
            open={aiPanelOpen}
            onClose={() => setAIPanelOpen(false)}
          />
        </section>
      </div>
      <footer className="w-full py-6 text-center text-textSecondary text-sm z-20">
        &copy; {new Date().getFullYear()} Universe Knowledge Tree. Designed by Bolt.
      </footer>
    </div>
  );
}
