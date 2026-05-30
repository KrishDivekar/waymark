"use client";

import { motion } from "framer-motion";

interface StreamItem {
  label: string;
  delay: number;
}

interface StreamColumn {
  title: string;
  items: StreamItem[];
  dotDelay: number;
}

const streams: StreamColumn[] = [
  {
    title: "Conceptual Vectors",
    items: [
      { label: "Market Reports", delay: 0.1 },
      { label: "Competitor Analysis", delay: 0.25 },
      { label: "LinkedIn Trends", delay: 0.4 },
      { label: "Consumer Signals", delay: 0.55 },
    ],
    dotDelay: 0,
  },
  {
    title: "Execution Blueprint",
    items: [
      { label: "Regulatory Maps", delay: 0.15 },
      { label: "Infrastructure Needs", delay: 0.3 },
      { label: "Talent Acquisition", delay: 0.45 },
      { label: "Supply Networks", delay: 0.6 },
    ],
    dotDelay: 0.8,
  },
  {
    title: "Milestone Tracking",
    items: [
      { label: "Capital Flow", delay: 0.2 },
      { label: "Launch Sequence", delay: 0.35 },
      { label: "Scaling Logic", delay: 0.5 },
      { label: "KPI Dashboards", delay: 0.65 },
    ],
    dotDelay: 1.6,
  },
];

export default function DataStreams() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 w-full">
      {streams.map((stream, si) => (
        <motion.div
          key={stream.title}
          className="relative flex flex-col items-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: si * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Stream title */}
          <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-[#FFD700] mb-8">
            {stream.title}
          </h4>

          {/* Vertical stream line with traveling dot */}
          <div className="relative w-full flex flex-col items-center">
            {/* The vertical line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[rgba(255,255,255,0.08)] via-[rgba(255,255,255,0.04)] to-transparent" />

            {/* Traveling dot */}
            <motion.div
              className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#FFD700] z-10"
              style={{
                boxShadow: "0 0 12px rgba(255,215,0,0.6), 0 0 30px rgba(255,215,0,0.2)",
              }}
              initial={{ top: "-4px", opacity: 0 }}
              whileInView={{
                top: ["0%", "100%"],
                opacity: [0, 1, 1, 0],
              }}
              viewport={{ once: true }}
              transition={{
                duration: 3,
                delay: stream.dotDelay,
                ease: "linear",
                repeat: Infinity,
                repeatDelay: 1,
              }}
            />

            {/* Data nodes */}
            <div className="relative flex flex-col gap-6 py-2 w-full">
              {stream.items.map((item, ii) => (
                <motion.div
                  key={item.label}
                  className="relative flex items-center gap-4"
                  initial={{ opacity: 0, x: si === 0 ? -20 : si === 2 ? 20 : 0, y: 10 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: item.delay + si * 0.1,
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {/* Node dot on the line */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full border border-[rgba(255,215,0,0.25)] bg-[rgba(255,215,0,0.06)] z-[1]" />

                  {/* Label — alternates left and right */}
                  <div
                    className={`flex-1 ${
                      ii % 2 === 0 ? "text-right pr-8" : "text-left pl-8"
                    }`}
                    style={{ [ii % 2 === 0 ? "marginRight" : "marginLeft"]: "50%" }}
                  >
                    <span className="font-serif text-sm italic text-[#9ca3af]">
                      {item.label}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
