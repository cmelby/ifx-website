import Link from 'next/link';
import IFXLogo from './IFXLogo';

export default function Footer() {
  return (
    <footer className="bg-slate-100 text-slate-600 py-16 border-t border-slate-200">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <IFXLogo className="w-10 h-10 text-cyan-600" />
            <span className="font-bold text-xl text-slate-900 tracking-widest uppercase">Technologies</span>
          </div>
          <p className="text-sm text-slate-500 max-w-sm mb-8 leading-relaxed">
            Advanced partition-controlled sample preparation consumables for LC-MS/MS workflows in clinical and analytical laboratories.
          </p>
          <div className="text-xs text-slate-400 tracking-wider">
            &copy; {new Date().getFullYear()} IFX TECHNOLOGIES. ALL RIGHTS RESERVED.
          </div>
        </div>
        
        <div>
          <h4 className="text-slate-900 font-semibold mb-6 tracking-widest uppercase text-sm">Explore</h4>
          <ul className="space-y-3 text-sm text-slate-500">
            <li><Link href="/#technology" className="hover:text-cyan-600 transition-colors">Technology</Link></li>
            <li><Link href="/#workflows" className="hover:text-cyan-600 transition-colors">Workflows</Link></li>
            <li><Link href="/applications" className="hover:text-cyan-600 transition-colors">Applications</Link></li>
            <li><Link href="/#about" className="hover:text-cyan-600 transition-colors">About Us</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-slate-900 font-semibold mb-6 tracking-widest uppercase text-sm">Contact</h4>
          <ul className="space-y-3 text-sm text-slate-500">
            <li className="hover:text-cyan-600 transition-colors cursor-pointer">Sales: sales@ifxtech.com</li>
            <li className="hover:text-cyan-600 transition-colors cursor-pointer">Support: support@ifxtech.com</li>
            <li className="text-cyan-600 font-mono">1-800-IFX-TECH</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
