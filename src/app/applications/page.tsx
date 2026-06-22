import Link from "next/link";
import { CheckSquare, Activity, AlertTriangle, Microscope, FlaskConical, Dna } from "lucide-react";
import IFXLogo from "@/components/IFXLogo";
import CalibrationChart from "@/components/CalibrationChart";

export default function Applications() {
  return (
    <div className="bg-slate-50 min-h-screen pb-24 text-slate-900">
      {/* Hero Header */}
      <div className="bg-white py-24 border-b border-slate-200 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-block px-3 py-1 bg-slate-100 border border-slate-200 text-cyan-700 text-xs font-mono tracking-widest uppercase mb-6 rounded">SYS.APPLICATIONS</div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 uppercase text-slate-900">
            Proven Clinical <span className="text-cyan-600">Applications</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-light">
            Achieve robust quantitative LC-MS/MS analysis across complex biological matrices with unmatched precision and speed.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-10 relative z-20">
        <div className="max-w-6xl mx-auto bg-white border border-slate-200 shadow-xl rounded-xl p-8 md:p-16">
          
          {/* Applications Hub Directory */}
          <div className="mb-24">
            <h2 className="text-2xl font-bold uppercase tracking-widest mb-8 border-b border-slate-200 pb-4 text-slate-900">
              Explore Applications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link href="/applications/hplc" className="group block bg-slate-50 border border-slate-200 p-8 hover:border-cyan-400 transition-all duration-300 rounded-lg">
                <FlaskConical className="text-cyan-600 mb-6 group-hover:scale-110 transition-transform" size={40} strokeWidth={1.5} />
                <h3 className="text-xl font-bold text-slate-900 uppercase tracking-widest mb-3">HPLC & LC-MS/MS</h3>
                <p className="text-slate-600 font-light text-sm">Environmental testing, pharmaceutical metabolites, and clinical assays.</p>
              </Link>

              <Link href="/applications/pathology" className="group block bg-slate-50 border border-slate-200 p-8 hover:border-indigo-400 transition-all duration-300 rounded-lg">
                <Microscope className="text-indigo-600 mb-6 group-hover:scale-110 transition-transform" size={40} strokeWidth={1.5} />
                <h3 className="text-xl font-bold text-slate-900 uppercase tracking-widest mb-3">Pathology Solutions</h3>
                <p className="text-slate-600 font-light text-sm">Advanced tissue diagnostics, biomarker extraction, and IHC/ISH prep.</p>
              </Link>
              
              <div className="group block bg-cyan-50 border border-cyan-200 p-8 relative overflow-hidden rounded-lg">
                <div className="absolute top-0 right-0 w-full h-full bg-cyan-500/5 pointer-events-none"></div>
                <Dna className="text-cyan-600 mb-6 group-hover:scale-110 transition-transform relative z-10" size={40} strokeWidth={1.5} />
                <h3 className="text-xl font-bold text-slate-900 uppercase tracking-widest mb-3 relative z-10">Endocrinology</h3>
                <p className="text-slate-600 font-light text-sm relative z-10">See featured steroid hormone extraction application below.</p>
              </div>
            </div>
          </div>

          <div className="mb-16">
            <div className="inline-block px-3 py-1 bg-cyan-50 border border-cyan-200 text-cyan-800 text-[10px] font-mono tracking-widest uppercase mb-6 rounded">Featured Application</div>
          </div>
          
          {/* Main Clinical Focus Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-white border border-slate-200 rounded flex items-center justify-center text-cyan-600 shadow-sm">
                  <Activity size={24} />
                </div>
                <h2 className="text-2xl font-bold uppercase tracking-widest text-slate-900">
                  Steroid Hormone Extraction
                </h2>
              </div>
              <p className="text-slate-600 mb-8 text-lg font-light leading-relaxed">
                The IFX partition-controlled technology is highly optimized for the rapid extraction of non-polar molecules from challenging matrices. 
              </p>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <CheckSquare className="text-cyan-600 mt-1 shrink-0" size={20} />
                  <div>
                    <strong className="text-slate-900 block uppercase tracking-wide">Testosterone & Estradiol</strong>
                    <span className="text-slate-500 text-sm font-light mt-1 block">Achieve excellent recovery rates and reproducibility from complex serum matrices.</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <CheckSquare className="text-cyan-600 mt-1 shrink-0" size={20} />
                  <div>
                    <strong className="text-slate-900 block uppercase tracking-wide">Low Limits of Quantification (LLOQ)</strong>
                    <span className="text-slate-500 text-sm font-light mt-1 block">Deliver the sensitivity required for critical clinical diagnostics without extensive sample concentration.</span>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="w-full">
              <CalibrationChart />
            </div>
          </div>

          <hr className="border-slate-200 mb-20" />

          {/* Difficult Matrices Section */}
          <div className="bg-amber-50 border border-amber-200 p-8 md:p-12 relative overflow-hidden rounded-xl">
             <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 blur-[80px]"></div>
            <div className="flex flex-col md:flex-row gap-10 items-center relative z-10">
              <div className="w-20 h-20 bg-white border border-amber-200 text-amber-600 flex items-center justify-center shrink-0 rounded-lg shadow-sm">
                <AlertTriangle size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 uppercase tracking-widest">Conquering Difficult Matrices</h3>
                <p className="text-slate-700 text-lg mb-8 font-light leading-relaxed">
                  Traditional solid-phase extraction (SPE) often clogs or fails when presented with challenging sample types. The IFX porous frit architecture combined with the liquid polymer phase naturally resists fouling.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="bg-white border border-amber-200 p-4 text-center group hover:border-amber-400 transition-colors rounded">
                    <span className="block font-bold text-slate-600 uppercase tracking-widest text-sm group-hover:text-amber-600 transition-colors">Cloudy Samples</span>
                  </div>
                  <div className="bg-white border border-amber-200 p-4 text-center group hover:border-amber-400 transition-colors rounded">
                    <span className="block font-bold text-slate-600 uppercase tracking-widest text-sm group-hover:text-amber-600 transition-colors">Lipemic Serum</span>
                  </div>
                  <div className="bg-white border border-amber-200 p-4 text-center group hover:border-amber-400 transition-colors rounded">
                    <span className="block font-bold text-slate-600 uppercase tracking-widest text-sm group-hover:text-amber-600 transition-colors">Hemolyzed Blood</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-20 text-center">
            <h3 className="text-2xl font-bold text-slate-900 mb-8 uppercase tracking-widest">Ready to validate your method?</h3>
            <Link href="/contact" className="inline-block bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-4 px-10 rounded-none transition-all duration-300 shadow-md uppercase tracking-widest text-sm rounded">
              Request Application Notes
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
