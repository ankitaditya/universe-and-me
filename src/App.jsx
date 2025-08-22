import React, { useState, useMemo } from "react";
import { universeTree } from "./data/universeTree";
import Starfield from "./components/Starfield";
import NodeGraph from "./components/NodeGraph";
import SearchBar from "./components/SearchBar";
import Breadcrumbs from "./components/Breadcrumbs";
import InfoPanel from "./components/InfoPanel";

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

  // Breadcrumbs path
  const path = useMemo(() => {
    return findNodePath(universeTree, selectedNode.name) || [universeTree];
  }, [selectedNode]);

  // Handle node selection
  function handleSelect(node) {
    setSelectedNode(node);
    setInfoNode(node);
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
    <div className="relative min-h-screen flex flex-col items-center justify-start bg-background overflow-x-hidden">
      <Starfield />
      <header className="w-full pt-12 pb-6 flex flex-col items-center z-20">
        <h1 className="font-serif text-5xl md:text-6xl text-primary drop-shadow-lg mb-2 text-center animate-fade-in">
          Universe Knowledge Tree
        </h1>
        <p className="text-textSecondary text-xl max-w-2xl text-center mb-6">
          Explore the universe hierarchically. Click or search to dig deeper into galaxies, life, technology, and everything in between.
        </p>
        <SearchBar value={searchTerm} onChange={handleSearch} />
      </header>
      <Breadcrumbs path={path} onSelect={handleSelect} />
      <main className="flex-1 w-full flex flex-col items-center justify-center z-10">
        <NodeGraph
          data={selectedNode}
          onSelect={node => {
            setSelectedNode(node);
            setInfoNode(node);
          }}
          selectedNode={infoNode}
          searchTerm={searchTerm}
        />
      </main>
      <InfoPanel node={infoNode} onClose={() => setInfoNode(null)} />
      <footer className="w-full py-6 text-center text-textSecondary text-sm z-20">
        &copy; {new Date().getFullYear()} Universe Knowledge Tree. Designed by Bolt.
      </footer>
    </div>
  );
}
