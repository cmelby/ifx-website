import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <div className="bg-black min-h-screen text-white pt-24 pb-24">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <div className="text-center mb-16">
          <div className="inline-block px-3 py-1 bg-zinc-900 border border-zinc-800 text-cyan-400 text-xs font-mono tracking-widest uppercase mb-6">SYS.CONTACT</div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 uppercase">
            Request a <span className="text-cyan-500">Sample</span>
          </h1>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto font-light">
            Connect with our engineering and sales teams to discover how IFX technologies can automate your laboratory and optimize your LC-MS/MS workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-start">
          
          {/* Contact Form */}
          <div className="bg-zinc-950 border border-zinc-800 p-8 shadow-[0_0_30px_rgba(0,0,0,0.8)] relative">
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyan-500 opacity-50 m-4 pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-cyan-500 opacity-50 m-4 pointer-events-none"></div>

            <h2 className="text-2xl font-bold uppercase tracking-widest mb-8 relative z-10">Inquiry Form</h2>
            <form className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-zinc-500 uppercase tracking-widest">First Name</label>
                  <input type="text" className="w-full bg-black border border-zinc-800 p-3 text-white focus:border-cyan-500 focus:outline-none transition-colors" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Last Name</label>
                  <input type="text" className="w-full bg-black border border-zinc-800 p-3 text-white focus:border-cyan-500 focus:outline-none transition-colors" placeholder="Doe" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Email Address</label>
                <input type="email" className="w-full bg-black border border-zinc-800 p-3 text-white focus:border-cyan-500 focus:outline-none transition-colors" placeholder="john.doe@laboratory.com" />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Institution / Company</label>
                <input type="text" className="w-full bg-black border border-zinc-800 p-3 text-white focus:border-cyan-500 focus:outline-none transition-colors" placeholder="Clinical Diagnostics Inc." />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Message</label>
                <textarea rows={4} className="w-full bg-black border border-zinc-800 p-3 text-white focus:border-cyan-500 focus:outline-none transition-colors" placeholder="I am interested in requesting a sample..." />
              </div>

              <button type="button" className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-4 rounded-none transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] uppercase tracking-widest text-sm mt-4">
                Transmit Request
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-12">
            <div>
              <h3 className="text-xl font-bold uppercase tracking-widest mb-6">Direct Channels</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-zinc-900 border border-zinc-800 text-cyan-500 flex items-center justify-center shrink-0 group-hover:border-cyan-500/50 transition-colors">
                    <Mail size={20} />
                  </div>
                  <div>
                    <strong className="block text-white uppercase tracking-wide text-sm mb-1">Sales & Inquiries</strong>
                    <span className="text-zinc-400 font-light cursor-pointer hover:text-cyan-400 transition-colors">sales@ifxtech.com</span>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-zinc-900 border border-zinc-800 text-cyan-500 flex items-center justify-center shrink-0 group-hover:border-cyan-500/50 transition-colors">
                    <Phone size={20} />
                  </div>
                  <div>
                    <strong className="block text-white uppercase tracking-wide text-sm mb-1">Support Line</strong>
                    <span className="text-zinc-400 font-mono text-sm cursor-pointer hover:text-cyan-400 transition-colors">1-800-IFX-TECH</span>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-zinc-900 border border-zinc-800 text-cyan-500 flex items-center justify-center shrink-0 group-hover:border-cyan-500/50 transition-colors">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <strong className="block text-white uppercase tracking-wide text-sm mb-1">Headquarters</strong>
                    <span className="text-zinc-400 font-light block leading-relaxed">
                      IFX Technologies<br/>
                      100 Innovation Drive<br/>
                      BioTech Park, Suite 400<br/>
                      San Diego, CA 92121
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-zinc-900/50 border border-zinc-800 p-6">
               <h4 className="text-cyan-500 uppercase tracking-widest text-xs font-bold mb-2">Technical Support</h4>
               <p className="text-zinc-400 text-sm font-light leading-relaxed mb-4">
                 Already using IFX consumables? Our application scientists are available to assist with method development and automation integration.
               </p>
               <span className="text-zinc-300 text-sm cursor-pointer hover:text-cyan-400 transition-colors underline underline-offset-4 decoration-zinc-700 hover:decoration-cyan-400">support@ifxtech.com</span>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
