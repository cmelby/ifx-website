import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <div className="bg-slate-50 min-h-screen text-slate-900 pt-24 pb-24">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <div className="text-center mb-16">
          <div className="inline-block px-3 py-1 bg-slate-100 border border-slate-200 text-cyan-700 text-xs font-mono tracking-widest uppercase mb-6 rounded">SYS.CONTACT</div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 uppercase text-slate-900">
            Request a <span className="text-cyan-600">Sample</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-light">
            Connect with our engineering and sales teams to discover how IFX technologies can automate your laboratory and optimize your LC-MS/MS workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-start">
          
          {/* Contact Form */}
          <div className="bg-white border border-slate-200 p-8 shadow-xl relative rounded-xl">
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyan-400 opacity-50 m-4 pointer-events-none rounded-tl"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-cyan-400 opacity-50 m-4 pointer-events-none rounded-br"></div>

            <h2 className="text-2xl font-bold uppercase tracking-widest mb-8 relative z-10 text-slate-900">Inquiry Form</h2>
            <form className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-500 uppercase tracking-widest">First Name</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 p-3 text-slate-900 focus:bg-white focus:border-cyan-500 focus:outline-none transition-colors rounded" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-500 uppercase tracking-widest">Last Name</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 p-3 text-slate-900 focus:bg-white focus:border-cyan-500 focus:outline-none transition-colors rounded" placeholder="Doe" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-500 uppercase tracking-widest">Email Address</label>
                <input type="email" className="w-full bg-slate-50 border border-slate-200 p-3 text-slate-900 focus:bg-white focus:border-cyan-500 focus:outline-none transition-colors rounded" placeholder="john.doe@laboratory.com" />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-500 uppercase tracking-widest">Institution / Company</label>
                <input type="text" className="w-full bg-slate-50 border border-slate-200 p-3 text-slate-900 focus:bg-white focus:border-cyan-500 focus:outline-none transition-colors rounded" placeholder="Clinical Diagnostics Inc." />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-500 uppercase tracking-widest">Message</label>
                <textarea rows={4} className="w-full bg-slate-50 border border-slate-200 p-3 text-slate-900 focus:bg-white focus:border-cyan-500 focus:outline-none transition-colors rounded" placeholder="I am interested in requesting a sample..." />
              </div>

              <button type="button" className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-4 rounded transition-all duration-300 shadow-md uppercase tracking-widest text-sm mt-4">
                Transmit Request
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-12">
            <div>
              <h3 className="text-xl font-bold uppercase tracking-widest mb-6 text-slate-900">Direct Channels</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-slate-100 border border-slate-200 text-cyan-600 flex items-center justify-center shrink-0 group-hover:border-cyan-400 transition-colors rounded">
                    <Mail size={20} />
                  </div>
                  <div>
                    <strong className="block text-slate-900 uppercase tracking-wide text-sm mb-1">Sales & Inquiries</strong>
                    <span className="text-slate-600 font-light cursor-pointer hover:text-cyan-600 transition-colors">sales@ifxtech.com</span>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-slate-100 border border-slate-200 text-cyan-600 flex items-center justify-center shrink-0 group-hover:border-cyan-400 transition-colors rounded">
                    <Phone size={20} />
                  </div>
                  <div>
                    <strong className="block text-slate-900 uppercase tracking-wide text-sm mb-1">Support Line</strong>
                    <span className="text-slate-600 font-mono text-sm cursor-pointer hover:text-cyan-600 transition-colors">1-800-IFX-TECH</span>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-slate-100 border border-slate-200 text-cyan-600 flex items-center justify-center shrink-0 group-hover:border-cyan-400 transition-colors rounded">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <strong className="block text-slate-900 uppercase tracking-wide text-sm mb-1">Headquarters</strong>
                    <span className="text-slate-600 font-light block leading-relaxed">
                      IFX Technologies<br/>
                      100 Innovation Drive<br/>
                      BioTech Park, Suite 400<br/>
                      San Diego, CA 92121
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-cyan-50 border border-cyan-100 p-6 rounded-xl shadow-sm">
               <h4 className="text-cyan-800 uppercase tracking-widest text-xs font-bold mb-2">Technical Support</h4>
               <p className="text-cyan-900/80 text-sm font-light leading-relaxed mb-4">
                 Already using IFX consumables? Our application scientists are available to assist with method development and automation integration.
               </p>
               <span className="text-cyan-700 text-sm cursor-pointer hover:text-cyan-600 transition-colors underline underline-offset-4 decoration-cyan-300 hover:decoration-cyan-500 font-medium">support@ifxtech.com</span>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
