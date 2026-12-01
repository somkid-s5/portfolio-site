'use client';

import React, { useState } from 'react';
import { Award, BookOpen, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { Certification } from '@/types/certification';
import { formatCertPeriod } from '@/lib/certification-utils';
import { credlyGoogleCloudBadges, profile } from '@/lib/profileData';
import CertificationCard from '@/components/features/certifications/CertificationCard';
import CertificationModal from '@/components/features/certifications/CertificationModal';

interface CertificationsProps {
  initialCertifications: Certification[];
}

const FEATURED_TRAINING_KEYWORDS = [
  'architecting on aws',
  'gcp advanced cloud solutions',
  'oracle database 19c',
  'cisco ccna',
  'cybersecurity professional',
  'basic penetration testing',
];

const Certifications = ({ initialCertifications }: CertificationsProps) => {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  const highlighted = initialCertifications.filter((c) => c.highlight).slice(0, 4);
  const displayCerts = highlighted.length > 0 ? highlighted : initialCertifications.slice(0, 4);

  const nonHighlighted = initialCertifications.filter(
    (c) => !displayCerts.some((d) => d.id === c.id),
  );

  const featuredTraining = FEATURED_TRAINING_KEYWORDS.map((kw) =>
    nonHighlighted.find((c) => c.name.toLowerCase().includes(kw)),
  ).filter((c): c is Certification => Boolean(c));

  const trainingList = featuredTraining.length > 0 ? featuredTraining : nonHighlighted.slice(0, 6);

  return (
    <section id="certifications" className="py-24 md:py-28 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-400 mb-3">
              <Award size={14} />
              <span>Credentials &amp; Training</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight text-white">
              Certifications &amp; Cloud Exams
            </h2>
            <p className="mt-3 text-slate-400 text-sm md:text-base leading-relaxed">
              Verified industry certifications, passed exams, instructor-led workshops, and {credlyGoogleCloudBadges.length} Google Cloud practical skill badges.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={profile.credly}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 font-mono text-xs transition-colors"
            >
              <span>Credly Profile</span>
              <ExternalLink size={13} />
            </a>
            <Link
              href="/certifications"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 bg-white/[0.03] hover:border-white/30 text-slate-200 font-mono text-xs transition-colors"
            >
              <span>All {initialCertifications.length} certificates &amp; badges</span>
              <span>&rarr;</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayCerts.map((cert) => (
            <CertificationCard key={cert.id} cert={cert} onClick={(c) => setSelectedCert(c)} />
          ))}
        </div>

        {trainingList.length > 0 && (
          <div className="mt-8 editorial-surface rounded-2xl p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-400">
                <BookOpen size={14} />
                <span>Featured Instructor-Led Workshops &amp; Specialist Training</span>
              </div>
              <Link
                href="/certifications"
                className="text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                Browse all {initialCertifications.length} certificates + {credlyGoogleCloudBadges.length} GCP skill badges &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {trainingList.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedCert(item)}
                  className="text-left rounded-xl bg-[#06080A]/75 border border-white/[0.07] hover:border-sky-500/40 p-4 flex flex-col justify-between gap-2 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono text-sky-400 uppercase truncate">
                      {item.vendor}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 shrink-0">
                      {formatCertPeriod(item)}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-white line-clamp-2">{item.name}</div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <CertificationModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
    </section>
  );
};

export default Certifications;
