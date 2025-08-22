import React, { useEffect, useRef, useState } from "react";
import * as d3 from "d3-force";
import { motion, AnimatePresence } from "framer-motion";

const NODE_RADIUS = 36;
const NODE_COLORS = [
  "primary",
  "secondary",
  "accent"
];

function flattenTree(node, parent = null, depth = 0, arr = []) {
  arr.push({ ...node, parent, depth, id: node.name });
  if (node.children) {
    for (let child of node.children) {
      flattenTree(child, node, depth + 1, arr);
    }
  }
  return arr;
}

export default function NodeGraph({
  data,
  onSelect,
  selectedNode,
  searchTerm
}) {
  const svgRef = useRef();
  const [nodes, setNodes] = useState([]);
  const [links, setLinks] = useState([]);
  const [simulation, setSimulation] = useState(null);

  // Flatten tree for search
  const flatNodes = flattenTree(data);

  // Filter nodes for search
  const visibleNodes = searchTerm
    ? flatNodes.filter(n =>
        n.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : null;

  useEffect(() => {
    // Build nodes/links for D3
    function buildGraph(node, parent = null, arr = [], links = [], depth = 0) {
      arr.push({
        ...node,
        id: node.name,
        fx: depth === 0 ? 0 : undefined,
        fy: depth === 0 ? 0 : undefined,
        depth
      });
      if (parent) {
        links.push({ source: parent.name, target: node.name });
      }
      if (node.children) {
        for (let child of node.children) {
          buildGraph(child, node, arr, links, depth + 1);
        }
      }
      return { arr, links };
    }
    const { arr, links: lks } = buildGraph(data);
    setNodes(arr);
    setLinks(lks);

    // D3 force simulation
    const sim = d3.forceSimulation(arr)
      .force("charge", d3.forceManyBody().strength(-220))
      .force("link", d3.forceLink(lks).id(d => d.id).distance(120))
      .force("center", d3.forceCenter(0, 0))
      .force("collision", d3.forceCollide(NODE_RADIUS * 1.2))
      .stop();

    for (let i = 0; i < 200; ++i) sim.tick();

    setSimulation(sim);

    return () => sim.stop();
  }, [data]);

  // Center SVG
  const width = 900;
  const height = 600;

  // Node color by depth
  function nodeColor(depth) {
    return `var(--tw-${NODE_COLORS[depth % NODE_COLORS.length]})`;
  }

  // Highlight search
  function isHighlighted(node) {
    if (!searchTerm) return false;
    return node.name.toLowerCase().includes(searchTerm.toLowerCase());
  }

  return (
    <div className="relative flex items-center justify-center w-full h-[600px] z-10">
      <svg
        ref={svgRef}
        width={width}
        height={height}
        viewBox={`-450 -300 900 600`}
        className="rounded-xl shadow-cosmic bg-surface/80 backdrop-blur-md"
        aria-label="Universe Knowledge Graph"
      >
        {/* Links */}
        {links.map((link, i) => {
          const source = nodes.find(n => n.id === link.source);
          const target = nodes.find(n => n.id === link.target);
          if (!source || !target) return null;
          return (
            <line
              key={i}
              x1={source.x}
              y1={source.y}
              x2={target.x}
              y2={target.y}
              stroke="#2F2F2F"
              strokeWidth={2}
              opacity={0.7}
            />
          );
        })}
        {/* Nodes */}
        <AnimatePresence>
          {nodes.map((node, i) => (
            <motion.g
              key={node.id}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              tabIndex={0}
              aria-label={node.name}
              onClick={() => onSelect(node)}
              onKeyDown={e => {
                if (e.key === "Enter" || e.key === " ") onSelect(node);
              }}
              style={{ cursor: "pointer" }}
            >
              <circle
                cx={node.x}
                cy={node.y}
                r={NODE_RADIUS}
                fill={isHighlighted(node) ? "#38bdf8" : nodeColor(node.depth)}
                stroke={selectedNode?.id === node.id ? "#f472b6" : "#9E7FFF"}
                strokeWidth={selectedNode?.id === node.id ? 6 : 3}
                filter="url(#glow)"
                className="transition-all duration-200"
              />
              <text
                x={node.x}
                y={node.y + 6}
                textAnchor="middle"
                fontSize={18}
                fontWeight={700}
                fill="#fff"
                style={{
                  pointerEvents: "none",
                  fontFamily: "Inter, sans-serif",
                  textShadow: "0 2px 8px #171717"
                }}
              >
                {node.name}
              </text>
            </motion.g>
          ))}
        </AnimatePresence>
        {/* Glow filter */}
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
      </svg>
    </div>
  );
}
