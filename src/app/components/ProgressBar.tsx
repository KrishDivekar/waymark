"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  label: string;
  value?: number;
}

export default function ProgressBar({ label, value = 100 }: ProgressBarProps) {
  return (
    <div className="mt-5 pt-4 border-t border-[rgba(255,255,255,0.04)]">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-medium tracking-widest uppercase text-[#4b5563]">
          {label}
        </span>
        <motion.span
          className="text-[11px] font-bold tracking-wider text-[#FFD700]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2, duration: 0.3 }}
        >
          {value}%
        </motion.span>
      </div>
      <div className="w-full h-[3px] bg-[rgba(255,255,255,0.04)] rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-[#FFD700] to-[rgba(255,215,0,0.6)]"
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}
