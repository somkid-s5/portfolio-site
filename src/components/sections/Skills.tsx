import React from 'react';
import { Cpu, Globe } from 'lucide-react';
import { languages, skillGroups } from '@/lib/profileData';

const Skills = () => {
  return (
    <section id="skills" className="py-24 md:py-28 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-400 mb-3">
              <Cpu size={14} />
              <span>Technical Capabilities</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight text-white">
              Systems &amp; Stack Matrix
            </h2>
            <p className="mt-3 text-slate-400 text-sm md:text-base leading-relaxed">
              Core platforms, virtualization layers, databases, and automation tools used in production operations and internal tooling.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08]">
            <Globe size={15} className="text-sky-400" />
            <span className="text-xs font-mono text-slate-400">Languages:</span>
            {languages.map((lang) => (
              <span key={lang.name} className="text-xs font-mono text-slate-200">
                {lang.name}{' '}
                <span className="text-slate-400">({lang.level})</span>
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.id}
              className="editorial-surface rounded-2xl p-6 flex flex-col justify-between hover:border-emerald-500/30 transition-colors"
            >
              <div>
                <h3 className="text-lg font-bold text-white">{group.title}</h3>
                <p className="mt-1 text-xs font-mono text-slate-400">{group.subtitle}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-lg bg-[#06080A]/80 border border-white/[0.08] text-slate-200 text-xs font-mono hover:border-emerald-500/40 hover:text-emerald-300 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
