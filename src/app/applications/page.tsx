import Link from "next/link";
import { CheckSquare, Activity, AlertTriangle } from "lucide-react";
import IFXLogo from "@/components/IFXLogo";
import CalibrationChart from "@/components/CalibrationChart";

export default function Applications() {
  return (
    <div className="bg-black min-h-screen pb-24 text-white">
      {/* Hero Header */}
      <div className="bg-zinc-950 py-24 border-b border-zinc-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#18181b_1px,transparent_1px),linear-gradient(to_bottom,#18181b_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-block px-3 py-1 bg-zinc-900 border border-zinc-800 text-cyan-400 text-xs font-mono tracking-widest uppercase mb-6">SYS.APPLICATIONS</div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 uppercase">
            Proven Clinical <span className="text-cyan-500">Applications</span>
          </h1>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto font-light">
            Achieve robust quantitative LC-MS/MS analysis across complex biological matrices with unmatched precision and speed.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-10 relative z-20">
        <div className="max-w-6xl mx-auto bg-black border border-zinc-800 shadow-[0_0_30px_rgba(0,0,0,0.8)] p-8 md:p-16">
          
          {/* Main Clinical Focus Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-zinc-900 border border-zinc-800 flex items-center justify-center text-cyan-500">
                  <Activity size={24} />
                </div>
                <h2 className="text-2xl font-bold uppercase tracking-widest">
                  Steroid Hormone Extraction
                </h2>
              </div>
              <p className="text-zinc-400 mb-8 text-lg font-light leading-relaxed">
                The IFX partition-controlled technology is highly optimized for the rapid extraction of non-polar molecules from challenging matrices. 
              </p>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <CheckSquare className="text-cyan-500 mt-1 shrink-0" size={20} />
                  <div>
                    <strong className="text-white block uppercase tracking-wide">Testosterone & Estradiol</strong>
                    <span className="text-zinc-500 text-sm font-light mt-1 block">Achieve excellent recovery rates and reproducibility from complex serum matrices.</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <CheckSquare className="text-cyan-500 mt-1 shrink-0" size={20} />
                  <div>
                    <strong className="text-white block uppercase tracking-wide">Low Limits of Quantification (LLOQ)</strong>
                    <span className="text-zinc-500 text-sm font-light mt-1 block">Deliver the sensitivity required for critical clinical diagnostics without extensive sample concentration.</span>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="w-full">
              <CalibrationChart />
            </div>
          </div>

          <hr className="border-zinc-900 mb-20" />

          {/* Difficult Matrices Section */}
          <div className="bg-zinc-900/50 border border-zinc-800 p-8 md:p-12 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-[80px]"></div>
            <div className="flex flex-col md:flex-row gap-10 items-center relative z-10">
              <div className="w-20 h-20 bg-black border border-zinc-700 text-amber-500 flex items-center justify-center shrink-0">
                <AlertTriangle size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-4 uppercase tracking-widest">Conquering Difficult Matrices</h3>
                <p className="text-zinc-400 text-lg mb-8 font-light leading-relaxed">
                  Traditional solid-phase extraction (SPE) often clogs or fails when presented with challenging sample types. The IFX porous frit architecture combined with the liquid polymer phase naturally resists fouling.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="bg-black border border-zinc-800 p-4 text-center group hover:border-amber-500/50 transition-colors">
                    <span className="block font-bold text-zinc-300 uppercase tracking-widest text-sm group-hover:text-amber-500 transition-colors">Cloudy Samples</span>
                  </div>
                  <div className="bg-black border border-zinc-800 p-4 text-center group hover:border-amber-500/50 transition-colors">
                    <span className="block font-bold text-zinc-300 uppercase tracking-widest text-sm group-hover:text-amber-500 transition-colors">Lipemic Serum</span>
                  </div>
                  <div className="bg-black border border-zinc-800 p-4 text-center group hover:border-amber-500/50 transition-colors">
                    <span className="block font-bold text-zinc-300 uppercase tracking-widest text-sm group-hover:text-amber-500 transition-colors">Hemolyzed Blood</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-20 text-center">
            <h3 className="text-2xl font-bold text-white mb-8 uppercase tracking-widest">Ready to validate your method?</h3>
            <Link href="/contact" className="inline-block bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-4 px-10 rounded-none transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] uppercase tracking-widest text-sm">
              Request Application Notes
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
