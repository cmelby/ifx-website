import Link from "next/link";
import { ArrowLeft, Microscope, Dna, Activity, CheckCircle2 } from "lucide-react";

export default function PathologyPage() {
  return (
    <div className="bg-slate-50 min-h-screen pb-24 text-slate-900">
      {/* Hero Header */}
      <div className="bg-white py-20 border-b border-slate-200 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <Link href="/applications" className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-medium mb-8 transition-colors">
            <ArrowLeft size={16} /> Back to Applications
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-slate-100 border border-slate-200 rounded flex items-center justify-center text-indigo-600">
              <Microscope size={24} />
            </div>
            <div className="inline-block px-3 py-1 bg-slate-100 border border-slate-200 text-indigo-700 text-xs font-mono tracking-widest uppercase rounded">SYS.PATHOLOGY</div>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 uppercase text-slate-900">
            Advanced <span className="text-indigo-600">Pathology Solutions</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl font-light">
            Elevate your diagnostic confidence. Accelerate biomarker extraction and standardize tissue sample preparation for molecular pathology, IHC, and ISH applications.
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
                Modern pathology relies on precise molecular diagnostics to guide targeted therapies. However, extracting high-quality nucleic acids and proteins from formalin-fixed, paraffin-embedded (FFPE) tissues or complex cytological specimens remains a significant challenge.
              </p>
              <p className="text-slate-700 leading-relaxed font-light">
                IFX brings partition-controlled extraction to the pathology lab. Our automated tips facilitate the rapid isolation of biomarkers with higher yield and purity, minimizing the variability inherent in manual deparaffinization and lysis protocols.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold uppercase tracking-widest mb-6 text-slate-900 border-b border-slate-200 pb-2">Key Workflows</h2>
              
              <div className="space-y-6">
                <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="mt-1 bg-indigo-50 p-2 rounded text-indigo-600">
                      <Dna size={20} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">Molecular Diagnostics (NGS/PCR)</h3>
                      <p className="text-slate-600 font-light text-sm mb-3">
                        Streamlined extraction of DNA and RNA from tissue biopsies for next-generation sequencing and polymerase chain reaction assays.
                      </p>
                      <ul className="text-sm text-slate-600 font-light space-y-1">
                        <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-indigo-600" /> High-fidelity nucleic acid recovery</li>
                        <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-indigo-600" /> Inhibitor-free extracts for sensitive amplification</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="mt-1 bg-purple-50 p-2 rounded text-purple-600">
                      <Activity size={20} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">Biomarker & Proteomics Analysis</h3>
                      <p className="text-slate-600 font-light text-sm mb-3">
                        Clean-up and enrichment of target proteins and peptides prior to LC-MS analysis in clinical research.
                      </p>
                      <ul className="text-sm text-slate-600 font-light space-y-1">
                        <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-purple-600" /> Scalable for high-throughput screening</li>
                        <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-purple-600" /> Minimal sample loss for low-abundance proteins</li>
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
              <h3 className="text-lg font-bold uppercase tracking-widest text-slate-900 mb-4">Automation Benefits</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-indigo-600 mt-0.5 shrink-0" />
                  <span className="text-slate-700 text-sm font-light"><strong>Standardization:</strong> Reduce inter-operator variability critical for diagnostic workflows.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-indigo-600 mt-0.5 shrink-0" />
                  <span className="text-slate-700 text-sm font-light"><strong>Walkaway Time:</strong> Automate tedious extraction steps directly on standard liquid handlers.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-indigo-600 mt-0.5 shrink-0" />
                  <span className="text-slate-700 text-sm font-light"><strong>Chain of Custody:</strong> Seamless integration with LIS systems by keeping samples in mapped microplates.</span>
                </li>
              </ul>
            </div>

            <div className="bg-indigo-900 text-white p-6 rounded-xl text-center">
              <h3 className="text-xl font-bold mb-3 uppercase tracking-widest">Explore Validation Data</h3>
              <p className="text-indigo-100 font-light text-sm mb-6">
                Review our whitepapers on FFPE extraction efficiency and reproducibility.
              </p>
              <Link href="/contact" className="inline-block bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-6 rounded transition-colors text-sm uppercase tracking-widest w-full shadow-md">
                Request Data
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
