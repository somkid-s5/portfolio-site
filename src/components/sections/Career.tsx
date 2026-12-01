import React from 'react';
import { Briefcase, Building2, Calendar, CheckCircle2, GraduationCap, ShieldCheck } from 'lucide-react';
import { education, experiences } from '@/lib/profileData';

const Career = () => {
  return (
    <section id="career" className="py-24 md:py-28 relative border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-400 mb-3">
            <Briefcase size={14} />
            <span>Experience &amp; Education</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight text-white">
            Production Track Record
          </h2>
          <p className="mt-3 text-slate-400 text-sm md:text-base leading-relaxed">
            Hands-on enterprise infrastructure administration, incident recovery, and large-scale client deployments.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp) => (
            <article
              key={exp.id}
              className="editorial-surface rounded-2xl p-6 sm:p-8 md:p-10 transition-colors hover:border-emerald-500/30"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-6 border-b border-white/[0.08]">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-xl md:text-2xl font-bold text-white">{exp.role}</h3>
                    {exp.current && (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] font-mono uppercase tracking-wider">
                        Current
                      </span>
                    )}
                  </div>

                  <p className="mt-1.5 text-emerald-400 font-semibold text-sm md:text-base">
                    {exp.company}
                  </p>

                  {exp.clientSite && (
                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs md:text-sm text-slate-300 font-mono">
                      <Building2 size={14} className="text-sky-400" />
                      <span>Client site: {exp.clientSite}</span>
                    </p>
                  )}
                </div>

                <div className="inline-flex items-center gap-2 text-xs md:text-sm font-mono text-slate-400 shrink-0">
                  <Calendar size={14} className="text-emerald-400" />
                  <span>{exp.period}</span>
                </div>
              </div>

              {exp.achievements && exp.achievements.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400 mb-4 flex items-center gap-2">
                    <ShieldCheck size={14} />
                    <span>Key Technical Achievements</span>
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {exp.achievements.map((item, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-white/[0.025] border border-white/[0.07] p-4 flex items-start gap-3"
                      >
                        <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                        <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                  {exp.achievements ? 'Core Responsibilities' : 'Key Contributions'}
                </h4>
                <ul className="space-y-2.5 text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {exp.responsibilities.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-emerald-400 font-mono mt-0.5">-</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-white/[0.06] flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-slate-300 text-[11px] font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}

          {/* Education Card */}
          <article className="editorial-surface rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border-l-2 border-l-sky-400/70">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-400">
                <GraduationCap size={15} />
                <span>Education</span>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-white">{education.degree}</h3>
              <p className="text-slate-300 text-sm">
                {education.institution} &middot; {education.major}
              </p>
            </div>

            <div className="flex flex-wrap md:flex-col items-start md:items-end gap-2 shrink-0">
              <span className="px-3 py-1 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-300 text-xs font-mono font-semibold">
                GPAX {education.gpax}
              </span>
              <span className="text-xs font-mono text-slate-400">{education.period}</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Career;
