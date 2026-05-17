"use client";

const rawData = [
  { target: 0.04, calculated: 0.04 },
  { target: 0.20, calculated: 0.20 },
  { target: 0.80, calculated: 0.80 },
  { target: 3.0, calculated: 3.0 },
  { target: 6.0, calculated: 5.8 },
  { target: 10.0, calculated: 10.2 },
];

export default function CalibrationChart() {
  // SVG coordinates: 800 width x 400 height
  // Map x: 0-11 to 0-800
  // Map y: 0-11 to 400-0
  const scaleX = 800 / 11;
  const scaleY = 400 / 11;
  
  // Trendline: y = 0.908357x + 0.0910581
  // Point 1: x = 0, y = 0.091
  // Point 2: x = 11, y = 0.908357(11) + 0.0910581 = 10.08
  const trendX1 = 0 * scaleX;
  const trendY1 = 400 - (0.091 * scaleY);
  const trendX2 = 11 * scaleX;
  const trendY2 = 400 - (10.08 * scaleY);

  return (
    <div className="w-full bg-[#0a0a0a] border border-zinc-800 p-8 relative group overflow-hidden shadow-[0_0_50px_rgba(0,0,0,1)] flex flex-col">
      {/* Background Reticle / Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:40px_40px] opacity-30 pointer-events-none"></div>
      
      {/* HUD Corner Accents */}
      <div className="absolute top-4 left-4 w-6 h-6 border-t border-l border-cyan-500/50 pointer-events-none"></div>
      <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-cyan-500/50 pointer-events-none"></div>
      <div className="absolute bottom-4 left-4 w-6 h-6 border-b border-l border-cyan-500/50 pointer-events-none"></div>
      <div className="absolute bottom-4 right-4 w-6 h-6 border-b border-r border-cyan-500/50 pointer-events-none"></div>

      <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
        {/* R-squared HUD Label */}
        <div className="bg-cyan-950/40 border border-cyan-800 px-4 py-2 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
          <span className="font-mono text-cyan-400 font-bold text-xl tracking-widest" style={{ textShadow: "0 0 10px rgba(34,211,238,0.8)" }}>
            R² &gt; 0.998
          </span>
        </div>

        {/* Equation HUD Label */}
        <div className="sm:text-right">
          <div className="font-mono text-[10px] text-zinc-500 tracking-widest uppercase mb-1">Calibration Curve</div>
          <div className="font-mono text-sm text-cyan-500 tracking-wider">y = 0.908x + 0.091</div>
        </div>
      </div>

      <div className="w-full relative z-10">
        <svg viewBox="-80 -20 920 480" className="w-full h-auto overflow-visible" preserveAspectRatio="xMidYMid meet">
          {/* Axes */}
          <line x1="0" y1="400" x2="800" y2="400" stroke="#27272a" strokeWidth="2" />
          <line x1="0" y1="0" x2="0" y2="400" stroke="#27272a" strokeWidth="2" />

          {/* Grid lines */}
          {[2, 4, 6, 8, 10].map(tick => {
            const posX = tick * scaleX;
            const posY = 400 - (tick * scaleY);
            return (
              <g key={`grid-${tick}`}>
                <line x1="0" y1={posY} x2="800" y2={posY} stroke="#27272a" strokeDasharray="4 4" strokeWidth="1" />
                <line x1={posX} y1="0" x2={posX} y2="400" stroke="#27272a" strokeDasharray="4 4" strokeWidth="1" />
              </g>
            );
          })}

          {/* Trendline */}
          <line 
            x1={trendX1} 
            y1={trendY1} 
            x2={trendX2} 
            y2={trendY2} 
            stroke="#22d3ee" 
            strokeWidth="4" 
            style={{ filter: "drop-shadow(0 0 8px rgba(34,211,238,0.8))" }}
          />

          {/* Data Points */}
          {rawData.map((point, i) => {
            const cx = point.target * scaleX;
            const cy = 400 - (point.calculated * scaleY);
            return (
              <circle 
                key={`point-${i}`}
                cx={cx} 
                cy={cy} 
                r="6" 
                fill="#ffffff" 
                stroke="#22d3ee" 
                strokeWidth="3"
                style={{ filter: "drop-shadow(0 0 6px rgba(255,255,255,0.8))" }}
              />
            );
          })}

          {/* X Axis Labels */}
          {[0, 2, 4, 6, 8, 10].map(tick => (
            <text key={`x-${tick}`} x={tick * scaleX} y="430" fill="#a1a1aa" fontSize="16" fontFamily="monospace" textAnchor="middle">{tick}</text>
          ))}
          <text x="400" y="470" fill="#a1a1aa" fontSize="20" fontFamily="monospace" textAnchor="middle">Target (ng/mL)</text>

          {/* Y Axis Labels */}
          {[0, 2, 4, 6, 8, 10].map(tick => (
            <text key={`y-${tick}`} x="-15" y={400 - (tick * scaleY)} fill="#a1a1aa" fontSize="16" fontFamily="monospace" textAnchor="end" dominantBaseline="middle">{tick}</text>
          ))}
          <g transform="translate(-60, 200) rotate(-90)">
            <text x="0" y="0" fill="#a1a1aa" fontSize="20" fontFamily="monospace" textAnchor="middle">Calculated (ng/mL)</text>
          </g>
        </svg>
      </div>
    </div>
  );
}
