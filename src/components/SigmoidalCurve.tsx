"use client";

export default function SigmoidalCurve() {
  // Generate SVG path for sigmoidal curve
  // y = 100 / (1 + exp(-0.15 * (x - 50)))
  // Map x: 0-100 to SVG 0-800
  // Map y: 0-100 to SVG 400-0
  const points = Array.from({ length: 101 }).map((_, i) => {
    const x = i;
    const yVal = 100 / (1 + Math.exp(-0.15 * (x - 50)));
    const svgX = x * 8;
    const svgY = 400 - (yVal * 4);
    return `${svgX},${svgY}`;
  }).join(" ");

  return (
    <div className="w-full bg-[#0a0a0a] border border-zinc-800 p-6 md:p-10 relative group shadow-[0_0_50px_rgba(0,0,0,1)] flex flex-col">
      {/* Background Reticle / Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:40px_40px] opacity-30 pointer-events-none"></div>

      <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start mb-10 gap-4">
        <div className="text-left">
          <div className="font-mono text-[10px] text-zinc-500 tracking-widest uppercase mb-1">Method Mapping</div>
          <div className="font-mono text-sm text-cyan-500 tracking-wider">Partition Window (5% - 95%)</div>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono bg-black/80 border border-zinc-800 p-2 shadow-lg">
           <div className="flex items-center gap-2"><div className="w-3 h-3 bg-blue-500/20 border border-blue-500"></div> <span className="text-zinc-400">Rinse Zone</span></div>
           <div className="flex items-center gap-2"><div className="w-3 h-3 bg-purple-500/20 border border-purple-500"></div> <span className="text-zinc-400">Elution Zone</span></div>
        </div>
      </div>

      <div className="w-full relative z-10">
        <svg viewBox="-80 -20 920 480" className="w-full h-auto overflow-visible" preserveAspectRatio="xMidYMid meet">
          {/* Axes */}
          <line x1="0" y1="400" x2="800" y2="400" stroke="#27272a" strokeWidth="2" />
          <line x1="0" y1="0" x2="0" y2="400" stroke="#27272a" strokeWidth="2" />
          
          {/* Grid lines */}
          {[20, 40, 60, 80].map(tick => {
            const pos = tick * 8; // x grid
            const yPos = 400 - (tick * 4); // y grid
            return (
              <g key={`grid-${tick}`}>
                <line x1="0" y1={yPos} x2="800" y2={yPos} stroke="#27272a" strokeDasharray="4 4" strokeWidth="1" />
                <line x1={pos} y1="0" x2={pos} y2="400" stroke="#27272a" strokeDasharray="4 4" strokeWidth="1" />
              </g>
            )
          })}

          {/* Reference Areas */}
          {/* 5% to 25% => x: 40 to 200 */}
          <rect x="40" y="0" width="160" height="400" fill="#3b82f6" fillOpacity="0.1" stroke="#3b82f6" strokeWidth="1" strokeOpacity="0.5" strokeDasharray="4 4" />
          {/* 75% to 95% => x: 600 to 760 */}
          <rect x="600" y="0" width="160" height="400" fill="#a855f7" fillOpacity="0.1" stroke="#a855f7" strokeWidth="1" strokeOpacity="0.5" strokeDasharray="4 4" />

          {/* The Curve */}
          <polyline 
            points={points} 
            fill="none" 
            stroke="#22d3ee" 
            strokeWidth="6" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            style={{ filter: "drop-shadow(0 0 10px rgba(34,211,238,0.8))" }}
          />

          {/* X Axis Labels */}
          {[0, 20, 40, 60, 80, 100].map(tick => (
            <text key={`x-${tick}`} x={tick * 8} y="430" fill="#a1a1aa" fontSize="16" fontFamily="monospace" textAnchor="middle">{tick}</text>
          ))}
          <text x="400" y="470" fill="#a1a1aa" fontSize="20" fontFamily="monospace" textAnchor="middle">% Organic Content</text>

          {/* Y Axis Labels */}
          {[0, 20, 40, 60, 80, 100].map(tick => (
            <text key={`y-${tick}`} x="-15" y={400 - (tick * 4)} fill="#a1a1aa" fontSize="16" fontFamily="monospace" textAnchor="end" dominantBaseline="middle">{tick}</text>
          ))}
          <g transform="translate(-60, 200) rotate(-90)">
            <text x="0" y="0" fill="#a1a1aa" fontSize="20" fontFamily="monospace" textAnchor="middle">% Partitioned into Polymer</text>
          </g>
        </svg>
      </div>
    </div>
  );
}
