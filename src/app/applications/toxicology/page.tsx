import Link from "next/link";
import { FlaskConical, AlertTriangle, Crosshair, ArrowLeft, ShieldAlert } from "lucide-react";

export default function Toxicology() {
  return (
    <div className="bg-black min-h-screen pb-24 text-white">
      {/* Hero Header */}
      <div className="bg-zinc-950 py-24 border-b border-zinc-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#18181b_1px,transparent_1px),linear-gradient(to_bottom,#18181b_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <Link href="/applications" className="inline-flex items-center gap-2 text-zinc-500 hover:text-amber-400 transition-colors mb-8 font-mono text-xs uppercase tracking-widest">
            <ArrowLeft size={14} /> Back to Applications
          </Link>
          <div className="max-w-4xl">
            <div className="inline-block px-3 py-1 bg-zinc-900 border border-zinc-800 text-amber-500 text-xs font-mono tracking-widest uppercase mb-6">Vertical: Clinical Toxicology</div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 uppercase">
              Forensic & <span className="text-amber-500">Toxicology Analysis</span>
            </h1>
            <p className="text-lg text-zinc-400 max-w-2xl font-light">
              Accelerate your drugs of abuse (DoA) testing and therapeutic drug monitoring. Our technology delivers clog-free, high-recovery extraction of morphines, amphetamines, and anticonvulsants from challenging matrices like whole blood, urine, and serum.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-10 relative z-20">
        <div className="max-w-6xl mx-auto bg-black border border-zinc-800 shadow-[0_0_30px_rgba(0,0,0,0.8)] p-8 md:p-16">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start mb-20">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-zinc-900 border border-zinc-800 flex items-center justify-center text-amber-500">
                  <ShieldAlert size={24} />
                </div>
                <h2 className="text-2xl font-bold uppercase tracking-widest">
                  Drugs of Abuse (DoA)
                </h2>
              </div>
              <p className="text-zinc-400 mb-8 text-lg font-light leading-relaxed">
                Urine and whole blood samples in forensic laboratories demand highly robust extraction methods. IFX eliminates the frustration of clogged SPE cartridges, maintaining a seamless flow regardless of sample viscosity.
              </p>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <Crosshair className="text-amber-500 mt-1 shrink-0" size={20} />
                  <div>
                    <strong className="text-white block uppercase tracking-wide">Opioids & Amphetamines</strong>
                    <span className="text-zinc-500 text-sm font-light mt-1 block">Reliable quantification of morphines, cocaine metabolites, and customary heroin formulations stretched with paracetamol/caffeine.</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Crosshair className="text-amber-500 mt-1 shrink-0" size={20} />
                  <div>
                    <strong className="text-white block uppercase tracking-wide">Anticonvulsants & TDM</strong>
                    <span className="text-zinc-500 text-sm font-light mt-1 block">Therapeutic drug monitoring of compounds like lamotrigine and oxcarbazepine directly from raw serum without extensive protein precipitation steps.</span>
                  </div>
                </li>
              </ul>
            </div>
            
            {/* Visual Callout / Abstract Workflow */}
            <div className="w-full bg-zinc-900/30 border border-zinc-800 p-8 relative group overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-[100px] pointer-events-none"></div>
               <div className="relative z-10">
                 <h3 className="font-mono text-amber-500 text-xs tracking-widest uppercase mb-8">Matrix Resilience</h3>
                 
                 <div className="space-y-4">
                   <div className="bg-black border border-zinc-800 p-4 flex items-center gap-4">
                     <div className="w-8 h-8 rounded-full border border-zinc-700 flex items-center justify-center shrink-0">
                       <div className="w-4 h-4 bg-red-900/80 rounded-full"></div>
                     </div>
                     <div className="text-sm font-bold tracking-wide uppercase text-zinc-300">Whole Blood / Hemolyzed</div>
                     <div className="ml-auto text-amber-500 font-mono text-xs">Clog-Free</div>
                   </div>
                   <div className="bg-black border border-zinc-800 p-4 flex items-center gap-4">
                     <div className="w-8 h-8 rounded-full border border-zinc-700 flex items-center justify-center shrink-0">
                       <div className="w-4 h-4 bg-yellow-600/50 rounded-full"></div>
                     </div>
                     <div className="text-sm font-bold tracking-wide uppercase text-zinc-300">Viscous Urine</div>
                     <div className="ml-auto text-amber-500 font-mono text-xs">Fast Flow</div>
                   </div>
                   <div className="bg-black border border-zinc-800 p-4 flex items-center gap-4">
                     <div className="w-8 h-8 rounded-full border border-zinc-700 flex items-center justify-center shrink-0">
                       <div className="w-4 h-4 bg-zinc-300/80 rounded-full"></div>
                     </div>
                     <div className="text-sm font-bold tracking-wide uppercase text-zinc-300">Lipemic Serum</div>
                     <div className="ml-auto text-amber-500 font-mono text-xs">High Recovery</div>
                   </div>
                 </div>

               </div>
            </div>
          </div>

          <hr className="border-zinc-900 mb-20" />

          <div className="mt-10 text-center">
            <h3 className="text-2xl font-bold text-white mb-8 uppercase tracking-widest">Upgrade your forensic workflows</h3>
            <Link href="/contact" className="inline-block bg-amber-500 hover:bg-amber-400 text-black font-bold py-4 px-10 rounded-none transition-all duration-300 shadow-[0_0_15px_rgba(245,158,11,0.3)] hover:shadow-[0_0_25px_rgba(245,158,11,0.6)] uppercase tracking-widest text-sm">
              Request Application Notes
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
