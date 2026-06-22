import Link from "next/link";
import { ArrowLeft, FlaskConical, Droplet, TestTube, CheckCircle2 } from "lucide-react";

export default function HPLCPage() {
  return (
    <div className="bg-slate-50 min-h-screen pb-24 text-slate-900">
      {/* Hero Header */}
      <div className="bg-white py-20 border-b border-slate-200 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <Link href="/applications" className="inline-flex items-center gap-2 text-cyan-600 hover:text-cyan-700 font-medium mb-8 transition-colors">
            <ArrowLeft size={16} /> Back to Applications
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-slate-100 border border-slate-200 rounded flex items-center justify-center text-cyan-600">
              <FlaskConical size={24} />
            </div>
            <div className="inline-block px-3 py-1 bg-slate-100 border border-slate-200 text-cyan-700 text-xs font-mono tracking-widest uppercase rounded">SYS.HPLC_LCMS</div>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 uppercase text-slate-900">
            High-Performance Liquid <br /> <span className="text-cyan-600">Chromatography (HPLC)</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl font-light">
            Streamlined sample preparation for complex matrices. Improve your column life and data quality with exceptionally clean extracts prior to HPLC and LC-MS/MS analysis.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 max-w-6xl mx-auto">
          
          {/* Main Content */}
          <div className="md:col-span-8 space-y-12">
            <section>
              <h2 className="text-2xl font-bold uppercase tracking-widest mb-6 text-slate-900 border-b border-slate-200 pb-2">Overview</h2>
              <p className="text-slate-700 leading-relaxed font-light mb-6">
                Sample preparation is often the major bottleneck in high-throughput chromatography laboratories. Whether analyzing environmental water samples, complex food matrices, or pharmaceutical metabolites, removing interfering compounds is critical for robust quantification and preventing instrument downtime.
              </p>
              <p className="text-slate-700 leading-relaxed font-light">
                The IFX partition-controlled technology provides a rapid, automation-ready solution to replace traditional solid-phase extraction (SPE) and liquid-liquid extraction (LLE) methods, delivering superior extract cleanliness in a fraction of the time.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold uppercase tracking-widest mb-6 text-slate-900 border-b border-slate-200 pb-2">Key Application Areas</h2>
              
              <div className="space-y-6">
                <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="mt-1 bg-cyan-50 p-2 rounded text-cyan-600">
                      <Droplet size={20} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">Environmental Testing</h3>
                      <p className="text-slate-600 font-light text-sm mb-3">
                        Extraction of pesticides, herbicides, and emerging contaminants (like PFAS) from groundwater, wastewater, and soil extracts.
                      </p>
                      <ul className="text-sm text-slate-600 font-light space-y-1">
                        <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-cyan-600" /> EPA Method Compliance</li>
                        <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-cyan-600" /> High Enrichment Factors</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="mt-1 bg-indigo-50 p-2 rounded text-indigo-600">
                      <TestTube size={20} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">Pharmaceutical & Toxicology</h3>
                      <p className="text-slate-600 font-light text-sm mb-3">
                        Therapeutic drug monitoring and quantification of drug metabolites in biological fluids (plasma, urine, whole blood).
                      </p>
                      <ul className="text-sm text-slate-600 font-light space-y-1">
                        <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-indigo-600" /> Phospholipid Removal</li>
                        <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-indigo-600" /> Protein Precipitation Alternative</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="md:col-span-4 space-y-8">
            <div className="bg-slate-100 border border-slate-200 p-6 rounded-xl">
              <h3 className="text-lg font-bold uppercase tracking-widest text-slate-900 mb-4">Why IFX for HPLC?</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-cyan-600 mt-0.5 shrink-0" />
                  <span className="text-slate-700 text-sm font-light"><strong>Extend Column Life:</strong> Drastically reduce particulate and matrix fouling on analytical columns.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-cyan-600 mt-0.5 shrink-0" />
                  <span className="text-slate-700 text-sm font-light"><strong>Reduce Ion Suppression:</strong> Deliver ultra-clean extracts to your MS detector for improved signal-to-noise ratios.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-cyan-600 mt-0.5 shrink-0" />
                  <span className="text-slate-700 text-sm font-light"><strong>Eliminate Drying Steps:</strong> Direct elution into mobile-phase compatible solvents saves hours of processing time.</span>
                </li>
              </ul>
            </div>

            <div className="bg-cyan-900 text-white p-6 rounded-xl text-center">
              <h3 className="text-xl font-bold mb-3 uppercase tracking-widest">Need an Application Note?</h3>
              <p className="text-cyan-100 font-light text-sm mb-6">
                Our application scientists can provide validated methods for your specific analytes.
              </p>
              <Link href="/contact" className="inline-block bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-3 px-6 rounded transition-colors text-sm uppercase tracking-widest w-full">
                Contact Support
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
