export default function Loading() {
  return (
    <div className="min-h-screen bg-[#06080A] flex flex-col items-center justify-center gap-4 text-slate-300 font-mono">
      <div className="w-10 h-10 rounded-full border-2 border-white/10 border-t-emerald-400 animate-spin" />
      <p className="text-xs tracking-widest uppercase text-slate-400">Loading portfolio...</p>
    </div>
  );
}
