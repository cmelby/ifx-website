"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function CoreTechSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Generate random dots for the animation
  const analytes = Array.from({ length: 40 }).map((_, i) => ({
    id: i,
    delay: Math.random() * 4,
    duration: 3 + Math.random() * 2,
    xStart: 40 + Math.random() * 20, // Flowing down the center initially (center is 50)
    // Destination: left or right polymer layer (15-20 or 80-85)
    xEnd: Math.random() > 0.5 ? 16 + Math.random() * 3 : 81 + Math.random() * 3,
    yEnd: 20 + Math.random() * 60, // Where they stop in the polymer phase
  }));

  return (
    <section id="technology" className="py-24 bg-white text-slate-800 border-b border-slate-200">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Content */}
          <div className="space-y-8">
            <div>
              <div className="inline-block px-3 py-1 bg-cyan-50 border border-cyan-200 text-cyan-700 text-xs font-mono tracking-widest uppercase mb-4 rounded">
                SYS.CORE_TECH
              </div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight uppercase leading-tight">
                Immobilized Liquid <span className="text-cyan-400">Polymer Phase</span>
              </h2>
            </div>
            
            <div className="space-y-6">
              <p className="text-slate-600 text-lg leading-relaxed font-light">
                Traditional sample preparation relies on surface interactions, demanding complex, independent optimization of loading, washing, and elution steps. The IFX solution shifts the paradigm entirely.
              </p>
              <p className="text-slate-600 text-lg leading-relaxed font-light">
                Our technology utilizes a partition-controlled system. Analytes partition into a confined, liquid-like polymer phase characterized by a low glass-transition temperature (Tg). This phase is securely immobilized within a highly porous frit inside an automation-ready pipette tip.
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-slate-200">
              {/* Feature 1 */}
              <div className="flex items-start gap-5 p-5 bg-slate-50 border border-slate-200 hover:border-cyan-400 transition-colors group rounded-lg">
                <div className="shrink-0 mt-1">
                  <svg className="w-6 h-6 text-cyan-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="12" cy="12" r="6" strokeDasharray="2 2" />
                  </svg>
                </div>
                <div>
                  <strong className="block text-slate-900 font-bold tracking-widest uppercase text-sm mb-1 group-hover:text-cyan-600 transition-colors">25 µm PORE SIZE</strong>
                  <span className="text-slate-600 text-sm font-light leading-relaxed">Ensures optimal flow dynamics and minimal backpressure during automated liquid handling.</span>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex items-start gap-5 p-5 bg-slate-50 border border-slate-200 hover:border-cyan-400 transition-colors group rounded-lg">
                <div className="shrink-0 mt-1">
                  <svg className="w-6 h-6 text-cyan-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M4 12h16M12 4v16" strokeDasharray="4 4" />
                    <rect x="8" y="8" width="8" height="8" />
                  </svg>
                </div>
                <div>
                  <strong className="block text-slate-900 font-bold tracking-widest uppercase text-sm mb-1 group-hover:text-cyan-600 transition-colors">~3 µm THIN POLYMER COATING</strong>
                  <span className="text-slate-600 text-sm font-light leading-relaxed">Provides incredibly short diffusion paths, yielding ultra-rapid equilibration and immense surface area.</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Column: Animated Data Viz */}
          <div className="w-full h-[500px] bg-white border border-slate-200 relative overflow-hidden flex items-center justify-center p-4 shadow-xl rounded-xl">
            
            {/* Background Reticle / Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:40px_40px] opacity-50"></div>
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-cyan-200"></div>
            <div className="absolute left-1/2 top-0 w-[1px] h-full bg-cyan-200"></div>
            
            {/* Corner brackets */}
            <div className="absolute top-4 left-4 w-6 h-6 border-t border-l border-cyan-400"></div>
            <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-cyan-400"></div>
            <div className="absolute bottom-4 left-4 w-6 h-6 border-b border-l border-cyan-400"></div>
            <div className="absolute bottom-4 right-4 w-6 h-6 border-b border-r border-cyan-400"></div>

            <svg viewBox="0 0 100 100" className="w-full h-full max-w-[400px] relative z-10" preserveAspectRatio="xMidYMid meet">
              
              {/* Central vertical channel (25µm pore space) */}
              <rect x="20" y="0" width="60" height="100" fill="#f8fafc" />

              {/* Frit Matrix Walls (Darker void edges) */}
              <rect x="0" y="0" width="15" height="100" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="0.5" />
              <rect x="85" y="0" width="15" height="100" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="0.5" />

              {/* Glowing Cyan Polymer Layer (~3µm ILPP Coating) */}
              {/* Left Wall */}
              <rect x="15" y="0" width="5" height="100" fill="rgba(34, 211, 238, 0.15)" />
              <line x1="20" y1="0" x2="20" y2="100" stroke="#22d3ee" strokeWidth="0.5" style={{ filter: "drop-shadow(0 0 2px #22d3ee)" }} />
              {/* Right Wall */}
              <rect x="80" y="0" width="5" height="100" fill="rgba(34, 211, 238, 0.15)" />
              <line x1="80" y1="0" x2="80" y2="100" stroke="#22d3ee" strokeWidth="0.5" style={{ filter: "drop-shadow(0 0 2px #22d3ee)" }} />

              {/* Flow Direction Indicators in the center */}
              <path d="M 50 0 L 50 100" stroke="#cbd5e1" strokeWidth="0.2" strokeDasharray="1 3" />
              
              {/* Analyte Particles Animation */}
              {mounted && analytes.map((analyte) => (
                <motion.circle
                  key={analyte.id}
                  r="0.8"
                  fill="#0f172a"
                  initial={{ cx: analyte.xStart, cy: -5, opacity: 0 }}
                  animate={{
                    cx: [analyte.xStart, analyte.xStart, analyte.xEnd],
                    cy: [-5, analyte.yEnd - 15, analyte.yEnd],
                    opacity: [0, 1, 1, 0.5],
                    fill: ["#0f172a", "#0f172a", "#22d3ee", "#22d3ee"],
                    r: [0.8, 0.8, 1.2, 1.2],
                  }}
                  transition={{
                    duration: analyte.duration,
                    delay: analyte.delay,
                    repeat: Infinity,
                    times: [0, 0.5, 0.8, 1],
                    ease: "easeInOut",
                  }}
                  style={{ filter: "drop-shadow(0 0 2px #22d3ee)" }}
                />
              ))}

              {/* UI Labels and Targeting Lines */}
              {/* 25 µm Flow Path Label */}
              <g className="font-mono text-[2px] uppercase tracking-widest" fill="#a1a1aa">
                <line x1="50" y1="85" x2="50" y2="92" stroke="#22d3ee" strokeWidth="0.2" />
                <line x1="30" y1="88.5" x2="70" y2="88.5" stroke="#22d3ee" strokeWidth="0.2" />
                <text x="50" y="96" textAnchor="middle" fill="#22d3ee">25 µm Flow Path</text>
              </g>

              {/* ~3 µm ILPP Coating Label (Left) */}
              <g className="font-mono text-[2.5px] uppercase" fill="#22d3ee">
                <circle cx="17.5" cy="30" r="0.5" fill="#22d3ee" />
                <polyline points="17.5,30 10,25 2,25" fill="none" stroke="#22d3ee" strokeWidth="0.2" />
                <text x="2" y="23" textAnchor="start" className="tracking-widest">~3 µm ILPP</text>
                <text x="2" y="27" textAnchor="start" fill="#64748b">COATING</text>
              </g>

              {/* Analyte Partitioning Label (Right) */}
              <g className="font-mono text-[2px] uppercase" fill="#22d3ee">
                <circle cx="82.5" cy="65" r="0.5" fill="#22d3ee" />
                <polyline points="82.5,65 90,70 98,70" fill="none" stroke="#22d3ee" strokeWidth="0.2" />
                <text x="98" y="68" textAnchor="end" className="tracking-widest">ANALYTE</text>
                <text x="98" y="72" textAnchor="end" fill="#64748b">PARTITIONING</text>
              </g>
            </svg>
          </div>

        </div>
      </div>
    </section>
  );
}
