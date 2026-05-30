"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// Cube vertices (centered at origin)
const S = 1;
const vertices: [number, number, number][] = [
  [-S, -S, -S], [S, -S, -S], [S, S, -S], [-S, S, -S],
  [-S, -S, S],  [S, -S, S],  [S, S, S],  [-S, S, S],
];

// Edges as pairs of vertex indices
const edges: [number, number][] = [
  [0,1],[1,2],[2,3],[3,0], // back face
  [4,5],[5,6],[6,7],[7,4], // front face
  [0,4],[1,5],[2,6],[3,7], // connecting edges
];

function project(
  point: [number, number, number],
  rotX: number,
  rotY: number,
  size: number
): [number, number, number] {
  let [x, y, z] = point;

  // Rotate Y
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const x1 = x * cosY - z * sinY;
  const z1 = x * sinY + z * cosY;

  // Rotate X
  const cosX = Math.cos(rotX);
  const sinX = Math.sin(rotX);
  const y1 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;

  // Perspective projection
  const perspective = 4;
  const scale = perspective / (perspective + z2);
  return [x1 * scale * size, y1 * scale * size, z2];
}

export default function WireframeCube() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [time, setTime] = useState(0);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 60, damping: 20 });
  const springY = useSpring(my, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      mx.set(nx);
      my.set(ny);
      setMousePos({ x: nx, y: ny });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, [mx, my]);

  // Idle rotation
  useEffect(() => {
    let frame: number;
    const animate = () => {
      setTime((t) => t + 0.003);
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  const size = 60;
  const cx = 150;
  const cy = 150;
  const rotX = time + mousePos.y * 0.3;
  const rotY = time * 1.3 + mousePos.x * 0.3;

  const projected = vertices.map((v) => project(v, rotX, rotY, size));

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.5 }}
    >
      <svg width="300" height="300" viewBox="0 0 300 300" className="mx-auto">
        {/* Glow filter */}
        <defs>
          <filter id="cubeGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="glow" />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Edges */}
        {edges.map(([a, b], i) => {
          const [x1, y1, z1] = projected[a];
          const [x2, y2, z2] = projected[b];
          const avgZ = (z1 + z2) / 2;
          const opacity = 0.3 + (avgZ + S) / (2 * S) * 0.5;
          return (
            <line
              key={i}
              x1={cx + x1}
              y1={cy + y1}
              x2={cx + x2}
              y2={cy + y2}
              stroke="#FFD700"
              strokeWidth={1.2}
              opacity={Math.max(0.15, Math.min(1, opacity))}
              filter="url(#cubeGlow)"
            />
          );
        })}

        {/* Vertices */}
        {projected.map(([x, y, z], i) => {
          const opacity = 0.4 + (z + S) / (2 * S) * 0.6;
          return (
            <circle
              key={i}
              cx={cx + x}
              cy={cy + y}
              r={2.5}
              fill="#FFD700"
              opacity={Math.max(0.2, Math.min(1, opacity))}
              filter="url(#cubeGlow)"
            />
          );
        })}
      </svg>

      {/* Ambient glow beneath cube */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 50% 50%, rgba(255,215,0,0.04) 0%, transparent 60%)",
        }}
      />
    </motion.div>
  );
}
