import Link from 'next/link';
import IFXLogo from './IFXLogo';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <IFXLogo className="w-12 h-12 text-slate-800 group-hover:text-cyan-600 transition-colors duration-300" />
            <span className="font-bold text-xl text-slate-900 tracking-widest uppercase hidden sm:block">Technologies</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 font-medium text-slate-500 text-sm tracking-widest uppercase">
          <Link href="/#technology" className="hover:text-cyan-600 transition-colors">Technology</Link>
          <Link href="/#workflows" className="hover:text-cyan-600 transition-colors">Workflows</Link>
          <Link href="/applications" className="hover:text-cyan-600 transition-colors">Applications</Link>
          <Link href="/#about" className="hover:text-cyan-600 transition-colors">About Us</Link>
        </nav>

        {/* CTA */}
        <div>
          <Link href="/contact" className="inline-block bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2.5 px-6 rounded-none transition-colors shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:shadow-[0_0_25px_rgba(6,182,212,0.5)] duration-300 text-sm tracking-widest uppercase">
            Request Sample
          </Link>
        </div>
      </div>
    </header>
  );
}
