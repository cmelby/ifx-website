"use client";

import { motion } from "framer-motion";

export default function FritAnimation() {
  // Generate random dots for the animation
  const analytes = Array.from({ length: 25 }).map((_, i) => ({
    id: i,
    delay: Math.random() * 4,
    duration: 4 + Math.random() * 2,
    xStart: 40 + Math.random() * 20, // Flowing down the center initially (center is 50)
    // Destination: left or right polymer layer (20-28 or 72-80)
    xEnd: Math.random() > 0.5 ? 22 + Math.random() * 4 : 74 + Math.random() * 4,
    yEnd: 30 + Math.random() * 50, // Where they stop in the polymer phase
  }));

  return (
    <div className="w-full h-full min-h-[350px] bg-white flex items-center justify-center relative overflow-hidden group">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:10px_10px] opacity-50"></div>

      <svg viewBox="0 0 100 100" className="w-full h-full max-w-[300px] relative z-10" preserveAspectRatio="xMidYMid meet">
        {/* Frit Structure (Dark/Zinc) */}
        <rect x="0" y="0" width="20" height="100" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
        <rect x="80" y="0" width="20" height="100" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />

        {/* Polymer Layer (Cyan Accent) */}
        <rect x="20" y="0" width="8" height="100" fill="rgba(6, 182, 212, 0.15)" stroke="#06b6d4" strokeWidth="0.5" strokeDasharray="2 2" />
        <rect x="72" y="0" width="8" height="100" fill="rgba(6, 182, 212, 0.15)" stroke="#06b6d4" strokeWidth="0.5" strokeDasharray="2 2" />

        {/* Dimension Labels */}
        <text x="50" y="96" fill="#64748b" fontSize="3" textAnchor="middle" className="font-mono uppercase tracking-widest">25 µm Pore Core</text>
        <line x1="30" y1="95" x2="70" y2="95" stroke="#94a3b8" strokeWidth="0.5" />
        
        <text x="10" y="50" fill="#94a3b8" fontSize="3" textAnchor="middle" transform="rotate(-90 10 50)" className="font-mono uppercase tracking-widest">Porous Frit</text>
        <text x="90" y="50" fill="#94a3b8" fontSize="3" textAnchor="middle" transform="rotate(90 90 50)" className="font-mono uppercase tracking-widest">Porous Frit</text>
        
        <text x="24" y="20" fill="#06b6d4" fontSize="2" textAnchor="middle" transform="rotate(-90 24 20)" className="font-mono uppercase tracking-widest">3µm Polymer</text>
        <text x="76" y="80" fill="#06b6d4" fontSize="2" textAnchor="middle" transform="rotate(90 76 80)" className="font-mono uppercase tracking-widest">3µm Polymer</text>

        {/* Flow Lines */}
        <path d="M 50 0 L 50 100" stroke="#cbd5e1" strokeWidth="0.5" strokeDasharray="2 4" />
        <path d="M 40 0 L 40 100" stroke="#e2e8f0" strokeWidth="0.25" strokeDasharray="1 5" />
        <path d="M 60 0 L 60 100" stroke="#e2e8f0" strokeWidth="0.25" strokeDasharray="1 5" />

        {/* Analyte Particles Animation */}
        {analytes.map((analyte) => (
          <motion.circle
            key={analyte.id}
            r="1.2"
            fill="#0f172a"
            initial={{ cx: analyte.xStart, cy: -5, opacity: 0 }}
            animate={{
              cx: [analyte.xStart, analyte.xStart, analyte.xEnd],
              cy: [-5, analyte.yEnd - 10, analyte.yEnd], // Flows down, then moves sideways into polymer
              opacity: [0, 1, 1, 0],
              fill: ["#0f172a", "#0f172a", "#0ea5e9", "#0ea5e9"], // Turns cyan when entering polymer
              r: [1.2, 1.2, 1.5, 1.5], // Slightly larger when partitioned
            }}
            transition={{
              duration: analyte.duration,
              delay: analyte.delay,
              repeat: Infinity,
              times: [0, 0.4, 0.8, 1], // Timing of the keyframes
              ease: "easeInOut",
            }}
            style={{ filter: "drop-shadow(0px 0px 2px rgba(6, 182, 212, 0.8))" }}
          />
        ))}
      </svg>
    </div>
  );
}
