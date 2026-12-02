'use client';

import React from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  Award,
  BookOpen,
  Download,
  Github,
  Linkedin,
  MapPin,
} from 'lucide-react';
import { heroMetrics, profile } from '@/lib/profileData';

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-[88vh] flex flex-col justify-between pt-24 md:pt-28 pb-10 overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto px-6 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left column: Identity, summary & actions */}
          <div className="lg:col-span-7 z-10 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] text-emerald-300 text-xs font-mono tracking-wide mb-6">
              <span className="relative flex w-2 h-2">
                <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full bg-emerald-400 w-2 h-2" />
              </span>
              <MapPin size={12} className="text-emerald-400" />
              <span>
                {profile.location} &middot; {profile.subtitle}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.04]">
              {profile.name}
            </h1>

            <p className="mt-3 text-xl sm:text-2xl md:text-3xl font-semibold text-transparent bg-clip-text bg-linear-to-r from-emerald-400 via-teal-300 to-sky-400">
              {profile.role}
            </p>

            <p className="mt-6 text-slate-300 text-sm sm:text-base md:text-lg max-w-[62ch] leading-relaxed">
              {profile.summary}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <a
                href={profile.resumeUrl}
                download="Somkid_Sodsai_Resume.pdf"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#06080A] font-semibold text-sm md:text-base transition-all duration-200 shadow-[0_8px_28px_rgba(16,185,129,0.28)]"
              >
                <Download size={18} />
                <span>Download Resume</span>
              </a>

              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] hover:border-white/25 text-white font-semibold text-sm md:text-base transition-all duration-200 group"
              >
                <span>View Flagship Projects</span>
                <ArrowRight
                  size={17}
                  className="text-emerald-400 group-hover:translate-x-1 transition-transform"
                />
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-5 text-xs font-mono text-slate-400">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Github size={15} className="text-slate-300" />
                <span>github.com/somkid-s5</span>
              </a>
              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-sky-300 transition-colors"
                >
                  <Linkedin size={15} className="text-sky-400" />
                  <span>LinkedIn</span>
                </a>
              )}
              <a
                href={profile.credly}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-emerald-300 transition-colors"
              >
                <Award size={15} className="text-emerald-400" />
                <span>Credly Badges</span>
              </a>
              <a
                href={profile.docs}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-sky-300 transition-colors"
              >
                <BookOpen size={15} className="text-sky-400" />
                <span>doc.smart-th.com</span>
              </a>
            </div>
          </div>

          {/* Right column: Frameless blended portrait */}
          <div className="lg:col-span-5 order-1 lg:order-2 relative flex justify-center lg:justify-end">
            <div className="relative w-[290px] sm:w-[360px] md:w-[410px] lg:w-[460px] aspect-[928/1152] select-none pointer-events-none">
              {/* Atmospheric ambient rim backlight matching portrait's studio cyan/warm lighting */}
              <div
                className="absolute -inset-6 rounded-full blur-3xl opacity-85"
                style={{
                  background:
                    'radial-gradient(ellipse at 44% 46%, rgba(20, 184, 166, 0.24), rgba(16, 185, 129, 0.1) 42%, rgba(56, 189, 248, 0.05) 60%, transparent 76%)',
                }}
                aria-hidden="true"
              />

              {/* Frameless cutout portrait feathered into #06080A */}
              <div className="relative w-full h-full portrait-blend-mask">
                <Image
                  src="/portrait-hero.webp"
                  alt="Somkid Sodsai — System Administrator"
                  fill
                  priority
                  sizes="(max-width: 640px) 290px, (max-width: 1024px) 410px, 460px"
                  className="object-contain object-bottom contrast-[1.03] saturate-[0.96]"
                />
              </div>

              {/* Seamless bottom dissolve into page canvas */}
              <div
                className="absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-[#06080A] via-[#06080A]/55 to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Hairline proof-point metrics strip */}
        <div className="mt-10 lg:mt-8 pt-6 border-t border-white/[0.08] grid grid-cols-2 md:grid-cols-4 gap-6">
          {heroMetrics.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {metric.value}
              </div>
              <div className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                {metric.label}
              </div>
              <div className="text-xs text-slate-400">{metric.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
