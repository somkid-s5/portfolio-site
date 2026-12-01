'use client';

import React from 'react';
import Image from 'next/image';
import { Award, ExternalLink, Maximize2 } from 'lucide-react';
import { Certification } from '@/types/certification';
import {
  formatCertPeriod,
  getBorderColor,
  getCredentialHref,
  getVendorColor,
} from '@/lib/certification-utils';

interface CertificationCardProps {
  cert: Certification;
  onClick?: (cert: Certification) => void;
}

const CertificationCard = ({ cert, onClick }: CertificationCardProps) => {
  const credentialHref = getCredentialHref(cert);
  const periodLabel = formatCertPeriod(cert);
  const categoryLabel =
    cert.category || (cert.cert_type === 'training' ? 'Training' : 'Certification');

  const handleClick = () => {
    if (onClick) {
      onClick(cert);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick(cert);
    }
  };

  return (
    <div
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={`group relative w-full bg-[#0D1117]/95 rounded-2xl border border-white/[0.08] overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl ${getBorderColor(
        cert.vendor,
      )} flex flex-col cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500/60`}
    >
      <div className="holo-sheen absolute inset-0 w-full h-full pointer-events-none" />
      <div className="sparkles absolute inset-0 w-full h-full pointer-events-none z-30 transition-opacity duration-300" />

      <div className="aspect-[4/3] w-full flex items-center justify-center p-3 relative bg-[#06080A] border-b border-white/[0.07] overflow-hidden">
        {cert.badge_image_url ? (
          <div className="relative w-full h-full rounded-lg overflow-hidden bg-white/[0.03] border border-white/[0.06]">
            <Image
              src={cert.badge_image_url}
              alt={cert.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
              className="object-contain p-1.5 transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02]">
            <Award size={28} className={getVendorColor(cert.vendor)} />
            <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
              {cert.vendor}
            </span>
          </div>
        )}

        <span className="absolute bottom-4 right-4 z-20 inline-flex items-center gap-1 rounded-md bg-black/75 border border-white/15 px-2 py-1 text-[10px] font-mono text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
          <Maximize2 size={10} className="text-emerald-400" />
          <span>Inspect</span>
        </span>
      </div>

      <div className="relative z-40 p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span
              className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white/[0.05] border border-white/[0.08] truncate max-w-[60%] ${getVendorColor(
                cert.vendor,
              )}`}
            >
              {cert.vendor}
            </span>
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 shrink-0">
              {categoryLabel}
            </span>
          </div>

          <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors leading-snug line-clamp-2">
            {cert.name}
          </h3>

          <p className="mt-2 text-xs font-mono text-slate-400">{periodLabel}</p>
        </div>

        <div className="pt-3 border-t border-white/[0.07] flex items-center justify-between gap-2 mt-auto">
          <span className="text-[11px] font-mono text-slate-400 truncate">
            {cert.level || 'Credential'}
            {cert.score ? ` · ${cert.score}% Pass` : ''}
          </span>

          {credentialHref && (
            <a
              href={credentialHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-emerald-300 transition hover:border-emerald-400 hover:bg-emerald-500/20 shrink-0"
            >
              <span>Verify</span>
              <ExternalLink size={10} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default CertificationCard;
