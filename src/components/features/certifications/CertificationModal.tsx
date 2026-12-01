'use client';

import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { Award, Calendar, CheckCircle2, ExternalLink, X } from 'lucide-react';
import { Certification } from '@/types/certification';
import {
  formatCertDate,
  formatCertPeriod,
  getCredentialHref,
  getVendorColor,
} from '@/lib/certification-utils';

interface CertificationModalProps {
  cert: Certification | null;
  onClose: () => void;
}

const CertificationModal = ({ cert, onClose }: CertificationModalProps) => {
  useEffect(() => {
    if (!cert) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [cert, onClose]);

  if (!cert || typeof document === 'undefined') return null;

  const credentialHref = getCredentialHref(cert);
  const issuedLabel = formatCertDate(cert.issue_date);
  const expiryLabel = formatCertDate(cert.expiry_date);

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={cert.name}
    >
      <div
        className="relative w-full max-w-4xl rounded-2xl border border-white/15 bg-[#0D1117] shadow-2xl overflow-hidden max-h-[calc(100vh-2rem)] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08] bg-[#06080A]/80 shrink-0">
          <div className="flex items-center gap-2.5 text-xs font-mono">
            <Award size={15} className={getVendorColor(cert.vendor)} />
            <span className={`uppercase tracking-wider ${getVendorColor(cert.vendor)}`}>
              {cert.vendor}
            </span>
            {cert.category && (
              <>
                <span className="text-slate-600">/</span>
                <span className="text-slate-400">{cert.category}</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 sm:p-8 overflow-y-auto space-y-6">
          {cert.badge_image_url ? (
            <div className="relative w-full h-[300px] sm:h-[460px] rounded-xl border border-white/[0.08] bg-[#06080A] p-3">
              <Image
                src={cert.badge_image_url}
                alt={cert.name}
                fill
                sizes="(max-width: 768px) 100vw, 880px"
                className="object-contain p-2"
              />
            </div>
          ) : (
            <div className="w-full py-12 flex flex-col items-center justify-center gap-3 rounded-xl border border-white/[0.08] bg-[#06080A]/70">
              <Award size={44} className={getVendorColor(cert.vendor)} />
              <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
                {cert.vendor} {cert.level ? `· ${cert.level}` : ''}
              </span>
            </div>
          )}

          <div className="space-y-3">
            <h3 className="text-xl sm:text-2xl font-bold text-white">{cert.name}</h3>

            <div className="flex flex-wrap gap-2.5 text-xs font-mono text-slate-300">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/[0.04] border border-white/[0.08]">
                <Calendar size={13} className="text-emerald-400" />
                <span>{formatCertPeriod(cert)}</span>
              </span>
              {cert.level && (
                <span className="px-3 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-slate-300">
                  {cert.level}
                </span>
              )}
              {cert.score !== null && cert.score !== undefined && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
                  <CheckCircle2 size={13} />
                  <span>Score: {cert.score}% (Pass)</span>
                </span>
              )}
              {issuedLabel && (
                <span className="px-3 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-slate-400">
                  Issued: {issuedLabel}
                </span>
              )}
              {expiryLabel && (
                <span className="px-3 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-slate-400">
                  Expires: {expiryLabel}
                </span>
              )}
            </div>

            {cert.notes && (
              <p className="text-sm text-slate-300 leading-relaxed pt-1">{cert.notes}</p>
            )}

            {cert.credential_id && (
              <p className="text-xs font-mono text-slate-400 break-all">
                Credential / Validation ID: {cert.credential_id}
              </p>
            )}
          </div>

          {credentialHref && (
            <div className="pt-2">
              <a
                href={credentialHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 px-5 py-3 text-xs font-mono font-semibold uppercase tracking-wider text-[#06080A] transition-colors"
              >
                <span>Verify Credential</span>
                <ExternalLink size={14} />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default CertificationModal;
