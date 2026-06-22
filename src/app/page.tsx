import Link from "next/link";
import { ArrowRight, RotateCw, Droplets, Cpu } from "lucide-react";
import IFXLogo from "@/components/IFXLogo";
import CoreTechSection from "@/components/CoreTechSection";
import SigmoidalCurve from "@/components/SigmoidalCurve";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white py-20 lg:py-32 border-b border-slate-200 text-slate-900">
        {/* Tech Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-8">
              <IFXLogo className="w-24 h-24 text-slate-900" />
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6 uppercase">
              The Next Evolution in <br className="hidden md:block" />
              <span className="text-cyan-600 [text-shadow:0_0_20px_rgba(6,182,212,0.3)]">Partition-Controlled</span> <br className="hidden md:block" /> Sample Preparation
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed font-light">
              Experience rapid equilibration and exceptionally clean extracts with our automation-ready pipette tip formats. Leave behind the complex optimizations of traditional SPE.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="#technology" className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-4 px-10 rounded-none transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] flex items-center gap-3 text-lg tracking-widest uppercase">
                Explore Tech <ArrowRight size={20} />
              </Link>
              <Link href="/applications" className="bg-transparent hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold py-4 px-10 rounded-none transition-all duration-300 text-lg tracking-widest uppercase">
                Clinical Apps
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CoreTechSection />

      {/* Partition Window Mapping (PWM) */}
      <section className="py-24 bg-slate-50 text-slate-900 border-b border-slate-200 relative">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-full bg-cyan-100/50 blur-[120px] pointer-events-none"></div>
        <div className="container mx-auto px-4 text-center max-w-5xl relative z-10">
          <div className="inline-block px-3 py-1 bg-white border border-slate-200 text-slate-500 text-xs font-mono tracking-widest uppercase mb-6 rounded">SYS.METHOD_DEV</div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6 uppercase">
            Partition Window <span className="text-cyan-600">Mapping (PWM)</span>
          </h2>
          <p className="text-lg text-slate-600 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
            Say goodbye to trial-and-error method development. Our entire extraction workflow is defined by a single sigmoidal partition curve. This revolutionary approach seamlessly maps extraction, rinse, and elution conditions across a 5% to 95% organic content gradient.
          </p>
          
          <div className="w-full max-w-4xl mx-auto relative">
            <SigmoidalCurve />
          </div>
        </div>
      </section>

      {/* The 3-Step Workflow */}
      <section id="workflows" className="py-24 bg-white text-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 uppercase">
              The Streamlined <span className="text-cyan-600">3-Step Workflow</span>
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto font-light">
              Processing takes minutes, not hours. The IFX system eliminates the need for vacuum manifolds and positive pressure systems entirely.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Step 1: Extraction */}
            <div className="bg-slate-50 border border-slate-200 p-8 relative overflow-hidden group hover:border-cyan-400 transition-colors duration-300 rounded-xl">
              <div className="absolute top-0 right-0 p-4 opacity-30 font-bold text-6xl text-cyan-600 font-mono">01</div>
              <div className="w-12 h-12 bg-white border border-slate-200 text-slate-500 flex items-center justify-center mb-6 group-hover:text-cyan-600 transition-colors rounded">
                <Droplets size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-4 uppercase tracking-wider">Extraction</h3>
              <p className="text-slate-600 mb-8 font-light text-sm leading-relaxed">
                Analytes rapidly partition from the sample matrix into the thin polymer coating within the frit.
              </p>
              <div className="bg-slate-100 border border-slate-200 p-4 flex items-center justify-between rounded">
                <div className="flex items-center gap-3 text-cyan-600">
                  <RotateCw size={18} />
                  <span className="font-mono text-xs uppercase">3 Cycles</span>
                </div>
                <span className="font-mono text-xs text-slate-500">~50s</span>
              </div>
            </div>

            {/* Step 2: Rinse */}
            <div className="bg-slate-50 border border-slate-200 p-8 relative overflow-hidden group hover:border-cyan-400 transition-colors duration-300 rounded-xl">
              <div className="absolute top-0 right-0 p-4 opacity-30 font-bold text-6xl text-cyan-600 font-mono">02</div>
              <div className="w-12 h-12 bg-white border border-slate-200 text-slate-500 flex items-center justify-center mb-6 group-hover:text-cyan-600 transition-colors rounded">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 uppercase tracking-wider">Rinse</h3>
              <p className="text-slate-600 mb-8 font-light text-sm leading-relaxed">
                Effectively removes undesirable matrix components such as proteins and strongly binding phospholipids.
              </p>
              <div className="bg-slate-100 border border-slate-200 p-4 flex items-center justify-between rounded">
                <div className="flex items-center gap-3 text-cyan-600">
                  <RotateCw size={18} />
                  <span className="font-mono text-xs uppercase">1 Cycle</span>
                </div>
                <span className="font-mono text-xs text-slate-500">~20s</span>
              </div>
            </div>

            {/* Step 3: Elution */}
            <div className="bg-slate-50 border border-slate-200 p-8 relative overflow-hidden group hover:border-cyan-400 transition-colors duration-300 rounded-xl">
              <div className="absolute top-0 right-0 p-4 opacity-30 font-bold text-6xl text-cyan-600 font-mono">03</div>
              <div className="w-12 h-12 bg-white border border-slate-200 text-slate-500 flex items-center justify-center mb-6 group-hover:text-cyan-600 transition-colors rounded">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 uppercase tracking-wider">Elution</h3>
              <p className="text-slate-600 mb-8 font-light text-sm leading-relaxed">
                High-efficiency recovery of the targeted analyte into the final analytical solvent, ready for LC-MS/MS injection.
              </p>
              <div className="bg-slate-100 border border-slate-200 p-4 flex items-center justify-between rounded">
                <div className="flex items-center gap-3 text-cyan-600">
                  <RotateCw size={18} />
                  <span className="font-mono text-xs uppercase">3 Cycles</span>
                </div>
                <span className="font-mono text-xs text-slate-500">~50s</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Automation Value Prop Banner */}
      <section className="py-16 bg-cyan-50 border-y border-cyan-100 text-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#cffafe_1px,transparent_1px),linear-gradient(to_bottom,#cffafe_1px,transparent_1px)] bg-[size:20px_20px] opacity-50"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto gap-8">
            <div className="flex items-center gap-8 md:w-2/3">
              <div className="w-16 h-16 bg-white border border-cyan-200 flex items-center justify-center shrink-0 rounded-lg shadow-sm">
                <Cpu size={32} className="text-cyan-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2 uppercase tracking-widest text-cyan-900">Native Automation Compatibility</h3>
                <p className="text-cyan-800 text-lg font-light">
                  Requires <strong className="text-cyan-900 font-semibold">zero extra hardware</strong>. Integrates seamlessly into standard liquid handling robotics, including platforms like the Tecan Freedom EVO.
                </p>
              </div>
            </div>
            <div>
              <Link href="/contact" className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-4 px-8 rounded-none transition-all duration-300 whitespace-nowrap shadow-md block text-center uppercase tracking-widest text-sm rounded">
                Automate Your Lab
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-24 bg-slate-50 text-slate-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block px-3 py-1 bg-white border border-slate-200 text-slate-500 text-xs font-mono tracking-widest uppercase mb-6 rounded">SYS.ABOUT_US</div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-8 uppercase">
              Pioneering <span className="text-cyan-600">Sample Preparation</span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed font-light mb-6">
              IFX is an advanced life sciences engineering firm dedicated to revolutionizing analytical chemistry and clinical diagnostics. We specialize in designing partition-controlled sample preparation consumables that dramatically reduce method development time and hardware complexity.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed font-light">
              By replacing surface-interaction dependency with liquid-like polymer partitioning, we empower laboratories to achieve unprecedented throughput, cleaner extracts, and deeper integration with existing automated liquid handling workflows.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
