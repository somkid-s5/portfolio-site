import Link from 'next/link';
import { ArrowLeft, FileQuestion } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#06080A] text-[#F3F5F7] flex flex-col items-center justify-center px-6 text-center relative overflow-hidden">
      <div className="relative z-10 max-w-md space-y-6 editorial-surface rounded-2xl p-8">
        <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 mx-auto">
          <FileQuestion size={24} />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-mono uppercase tracking-widest text-emerald-400">Error 404</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">Page Not Found</h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            The page or project you requested does not exist or may have moved.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#06080A] font-semibold text-sm transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Return Home</span>
        </Link>
      </div>
    </div>
  );
}
