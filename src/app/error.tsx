'use client';

import { RefreshCw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-[#06080A] text-[#F3F5F7] flex flex-col items-center justify-center px-6 text-center">
      <div className="max-w-md editorial-surface rounded-2xl p-8 space-y-5">
        <p className="text-xs font-mono uppercase tracking-widest text-rose-400">Unexpected Error</p>
        <h2 className="text-2xl font-bold text-white">Something Went Wrong</h2>
        <p className="text-sm text-slate-400">
          {error.message || 'Unable to load this view right now.'}
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex items-center gap-2 px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-[#06080A] font-semibold rounded-xl transition-colors text-sm cursor-pointer"
        >
          <RefreshCw size={15} />
          <span>Try Again</span>
        </button>
      </div>
    </div>
  );
}
