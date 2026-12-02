'use client';

import React, { useState } from 'react';
import { Award, BookOpen, Check, Copy, Download, ExternalLink, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { profile } from '@/lib/profileData';

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored when clipboard API is unavailable
    }
  };

  return (
    <section id="contact" className="py-24 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="editorial-surface rounded-2xl p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-400">
              <Terminal size={14} />
              <span>Interview &amp; Contact</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
              Ready to discuss System Administration &amp; Cloud roles
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              Based in {profile.location}. Reach out directly by email, download the 1-page PDF resume, or review verified credentials and repositories.
            </p>
          </div>

          <div className="flex flex-col gap-3 w-full lg:w-auto lg:min-w-[380px]">
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="flex-1 inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#06080A] font-semibold text-sm transition-colors"
              >
                <Mail size={16} />
                <span>{profile.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] text-slate-200 text-xs font-mono transition-colors cursor-pointer"
                aria-label="Copy email address"
              >
                {copied ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={profile.resumeUrl}
                download="Somkid_Sodsai_Resume.pdf"
                className="flex-1 min-w-[90px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-white/10 bg-[#06080A]/70 hover:border-emerald-500/40 text-slate-200 text-xs font-mono transition-colors"
              >
                <Download size={14} className="text-emerald-400" />
                <span>Resume</span>
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[90px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-white/10 bg-[#06080A]/70 hover:border-white/25 text-slate-200 text-xs font-mono transition-colors"
              >
                <Github size={14} />
                <span>GitHub</span>
              </a>
              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[90px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-white/10 bg-[#06080A]/70 hover:border-sky-500/40 text-slate-200 text-xs font-mono transition-colors"
                >
                  <Linkedin size={14} className="text-sky-400" />
                  <span>LinkedIn</span>
                </a>
              )}
              <a
                href={profile.credly}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[90px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-white/10 bg-[#06080A]/70 hover:border-emerald-500/40 text-slate-200 text-xs font-mono transition-colors"
              >
                <Award size={14} className="text-emerald-400" />
                <span>Credly</span>
              </a>
              <a
                href={profile.docs}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[90px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-white/10 bg-[#06080A]/70 hover:border-sky-500/40 text-slate-200 text-xs font-mono transition-colors"
              >
                <BookOpen size={14} className="text-sky-400" />
                <span>Docs</span>
                <ExternalLink size={11} className="opacity-60" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
