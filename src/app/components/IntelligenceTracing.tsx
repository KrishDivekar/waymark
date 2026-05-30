
"use client";

import { motion } from "framer-motion";

const nodes = [
  { id: "land", label: "Land Permits", x: 60, y: 140 },
  { id: "arch", label: "Architects", x: 260, y: 60 },
  { id: "bank", label: "Banks", x: 460, y: 130 },
  { id: "legal", label: "Legal", x: 340, y: 200 },
  { id: "supply", label: "Supply Chain", x: 160, y: 220 },
];

// Path connecting all nodes in order
const pathD = `M ${nodes[0].x} ${nodes[0].y} C ${nodes[0].x + 80} ${nodes[0].y - 60}, ${nodes[1].x - 80} ${nodes[1].y + 20}, ${nodes[1].x} ${nodes[1].y} S ${nodes[2].x - 80} ${nodes[2].y - 40}, ${nodes[2].x} ${nodes[2].y} S ${nodes[3].x + 40} ${nodes[3].y + 30}, ${nodes[3].x} ${nodes[3].y} S ${nodes[4].x + 40} ${nodes[4].y - 20}, ${nodes[4].x} ${nodes[4].y}`;

export default function IntelligenceTracing() {
  return (
    <div className="tracing-section w-full max-w-xl mx-auto">
      <svg
        viewBox="0 0 520 280"
        className="w-full h-auto"
        style={{ filter: "drop-shadow(0 0 1px rgba(255,215,0,0.1))" }}
      >
        {/* Grid dots background */}
        {Array.from({ length: 8 }).map((_, row) =>
          Array.from({ length: 13 }).map((_, col) => (
            <circle
              key={`${row}-${col}`}
              cx={col * 40 + 20}
              cy={row * 35 + 15}
              r={0.8}
              fill="rgba(255,255,255,0.06)"
            />
          ))
        )}

        {/* Trace path */}
        <motion.path
          d={pathD}
          className="trace-line"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.5, ease: "easeInOut", delay: 0.3 }}
        />

        {/* Node dots + labels */}
        {nodes.map((node, i) => (
          <motion.g
            key={node.id}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 + i * 0.3, duration: 0.5 }}
          >
            {/* Outer ring */}
            <circle
              cx={node.x}
              cy={node.y}
              r={14}
              className="trace-dot-ring"
            />
            {/* Inner dot */}
            <circle
              cx={node.x}
              cy={node.y}
              r={4}
              className="trace-dot"
              style={{ animationDelay: `${i * 0.4}s` }}
            />
            {/* Label */}
            <text
              x={node.x}
              y={node.y - 22}
              textAnchor="middle"
              className={i === 0 ? "trace-label trace-label-active" : "trace-label"}
            >
              {node.label}
            </text>
          </motion.g>
        ))}
      </svg>
    </div>
  );
}
