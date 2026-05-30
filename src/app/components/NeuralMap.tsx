"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

interface Node {
  x: number;
  y: number;
}

interface Edge {
  from: number;
  to: number;
}

export default function NeuralMap() {
  // Generate a deterministic set of nodes and edges
  const { nodes, edges } = useMemo(() => {
    const n: Node[] = [
      { x: 50, y: 30 }, { x: 150, y: 80 }, { x: 280, y: 40 },
      { x: 400, y: 90 }, { x: 520, y: 35 }, { x: 650, y: 75 },
      { x: 780, y: 45 }, { x: 900, y: 85 }, { x: 100, y: 160 },
      { x: 230, y: 140 }, { x: 370, y: 170 }, { x: 500, y: 130 },
      { x: 620, y: 160 }, { x: 750, y: 140 }, { x: 880, y: 170 },
      { x: 60, y: 230 }, { x: 200, y: 250 }, { x: 340, y: 220 },
      { x: 460, y: 260 }, { x: 580, y: 230 }, { x: 710, y: 250 },
      { x: 840, y: 220 }, { x: 950, y: 250 },
    ];
    const e: Edge[] = [
      { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 },
      { from: 3, to: 4 }, { from: 4, to: 5 }, { from: 5, to: 6 },
      { from: 6, to: 7 }, { from: 0, to: 8 }, { from: 1, to: 9 },
      { from: 2, to: 9 }, { from: 3, to: 10 }, { from: 4, to: 11 },
      { from: 5, to: 12 }, { from: 6, to: 13 }, { from: 7, to: 14 },
      { from: 8, to: 9 }, { from: 9, to: 10 }, { from: 10, to: 11 },
      { from: 11, to: 12 }, { from: 12, to: 13 }, { from: 13, to: 14 },
      { from: 8, to: 15 }, { from: 9, to: 16 }, { from: 10, to: 17 },
      { from: 11, to: 18 }, { from: 12, to: 19 }, { from: 13, to: 20 },
      { from: 14, to: 21 }, { from: 15, to: 16 }, { from: 16, to: 17 },
      { from: 17, to: 18 }, { from: 18, to: 19 }, { from: 19, to: 20 },
      { from: 20, to: 21 }, { from: 21, to: 22 }, { from: 3, to: 11 },
      { from: 1, to: 10 }, { from: 5, to: 13 },
    ];
    return { nodes: n, edges: e };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg
        viewBox="0 0 1000 280"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Edges — animate in on scroll */}
        {edges.map((edge, i) => (
          <motion.line
            key={`e-${i}`}
            x1={nodes[edge.from].x}
            y1={nodes[edge.from].y}
            x2={nodes[edge.to].x}
            y2={nodes[edge.to].y}
            stroke="rgba(255,215,0,0.06)"
            strokeWidth={1}
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 1.5,
              delay: i * 0.04,
              ease: "easeOut",
            }}
          />
        ))}

        {/* Nodes */}
        {nodes.map((node, i) => (
          <motion.circle
            key={`n-${i}`}
            cx={node.x}
            cy={node.y}
            r={2}
            fill="rgba(255,215,0,0.12)"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 0.5,
              delay: 0.3 + i * 0.05,
              ease: "easeOut",
            }}
          />
        ))}
      </svg>
    </div>
  );
}
