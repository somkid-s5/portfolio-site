import React from 'react';
import { Layers, Server, Shield, Terminal } from 'lucide-react';
import { operatingPillars, profile } from '@/lib/profileData';

const pillarIcons = [Server, Terminal, Layers];

const About = () => {
  return (
    <section id="about" className="py-24 md:py-28 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-400">
              <Shield size={14} />
              <span>How I Operate</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
              Bridging On-Premises Reliability with Modern Automation
            </h2>

            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              Supporting mission-critical enterprise workloads at {profile.location} taught me that strong system administration combines disciplined troubleshooting with repeatable software tooling.
            </p>

            <p className="text-slate-400 text-sm leading-relaxed">
              When manual daily checks or scattered asset spreadsheets slow down operations, I build focused internal tools—like <span className="text-white font-medium">InfraHealth</span> and <span className="text-white font-medium">SysOps IT Asset Inventory</span>—so teams gain visibility without adding operational risk.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {operatingPillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx % pillarIcons.length];
              return (
                <div
                  key={pillar.title}
                  className="editorial-surface rounded-2xl p-6 flex flex-col sm:flex-row sm:items-start gap-4 hover:border-emerald-500/30 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 shrink-0">
                    <Icon size={18} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-base md:text-lg font-bold text-white">{pillar.title}</h3>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                      {pillar.description}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {pillar.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
