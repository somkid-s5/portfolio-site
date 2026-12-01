'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import { Certification } from '@/types/certification';
import { Award, Cloud, ExternalLink, Search } from 'lucide-react';
import { getCertGroup, type CertGroup } from '@/lib/certification-utils';
import {
  credlyEventAndPathwayBadges,
  credlyGoogleCloudBadges,
  profile,
} from '@/lib/profileData';
import CertificationCard from '@/components/features/certifications/CertificationCard';
import CertificationModal from '@/components/features/certifications/CertificationModal';
import Footer from '@/components/Footer';

interface CertificationsClientProps {
  initialCertifications: Certification[];
}

type FilterTab = 'all' | CertGroup;

export default function CertificationsClient({ initialCertifications }: CertificationsClientProps) {
  const [certifications] = useState<Certification[]>(initialCertifications);
  const [filter, setFilter] = useState<FilterTab>('all');
  const [search, setSearch] = useState('');
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  const counts = useMemo(() => {
    let certs = 0;
    let training = 0;
    let competition = 0;
    for (const c of certifications) {
      const grp = getCertGroup(c);
      if (grp === 'certifications') certs += 1;
      else if (grp === 'training') training += 1;
      else competition += 1;
    }
    return {
      all: certifications.length,
      certifications: certs,
      training,
      competition,
    };
  }, [certifications]);

  const filteredCertifications = useMemo(() => {
    const q = search.toLowerCase();
    return certifications.filter((cert) => {
      const grp = getCertGroup(cert);
      const matchesFilter = filter === 'all' || grp === filter;
      const matchesSearch =
        (cert.name || '').toLowerCase().includes(q) ||
        (cert.vendor || '').toLowerCase().includes(q) ||
        (cert.category || '').toLowerCase().includes(q) ||
        (cert.notes || '').toLowerCase().includes(q);
      return matchesFilter && matchesSearch;
    });
  }, [certifications, filter, search]);

  const tabs: { key: FilterTab; label: string; count: number }[] = [
    { key: 'all', label: 'All Certificates', count: counts.all },
    { key: 'certifications', label: 'Certifications & Exams', count: counts.certifications },
    { key: 'training', label: 'Training & Workshops', count: counts.training },
    { key: 'competition', label: 'Competitions', count: counts.competition },
  ];

  return (
    <div className="min-h-screen bg-[#06080A] text-white font-sans overflow-x-hidden relative">
      <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
        <div className="flex flex-col items-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-mono tracking-wider mb-4">
            <Award size={13} />
            <span>VERIFIED CREDENTIALS VAULT</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-4 text-white text-center tracking-tight">
            Certifications, Training &amp; Badges
          </h1>
          <p className="text-slate-400 max-w-2xl text-center text-sm md:text-base mb-8">
            Complete archive of {certifications.length} verified certificates, vendor exams, NCSA &amp; cloud bootcamps, plus {credlyGoogleCloudBadges.length} Google Cloud practical skill badges. Click any card to inspect the full document.
          </p>

          <div className="w-full max-w-5xl flex flex-col gap-4">
            <div className="relative w-full group">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-emerald-400 transition-colors"
                size={18}
              />
              <input
                id="certifications-search"
                name="certifications-search"
                type="text"
                placeholder="Search by title, vendor (Oracle, Fortinet, AWS, NCSA, Udemy)..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search certifications"
                autoComplete="off"
                className="w-full bg-[#0D1117] border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-white focus:outline-none focus:border-emerald-500 transition-colors font-mono text-sm"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              {tabs.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setFilter(t.key)}
                  className={`px-3.5 py-2 rounded-xl border font-mono text-xs whitespace-nowrap transition-colors cursor-pointer ${
                    filter === t.key
                      ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300'
                      : 'bg-[#0D1117] border-white/10 text-slate-400 hover:border-white/25 hover:text-slate-200'
                  }`}
                >
                  {t.label} ({t.count})
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCertifications.map((cert) => (
            <CertificationCard key={cert.id} cert={cert} onClick={(c) => setSelectedCert(c)} />
          ))}
        </div>

        {filteredCertifications.length === 0 && (
          <div className="text-center py-20 border border-dashed border-white/10 rounded-2xl mt-6">
            <p className="text-slate-400 text-base">No certifications found matching your criteria.</p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setFilter('all');
              }}
              className="mt-4 text-emerald-400 hover:underline font-mono text-sm cursor-pointer"
            >
              Clear all filters
            </button>
          </div>
        )}

        {/* Credly Hands-on Lab & Skill Badges */}
        <section className="mt-20 pt-14 border-t border-white/[0.08]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-sky-400 mb-2">
                <Cloud size={14} />
                <span>Credly Hands-On Lab &amp; Skill Badges</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                Google Cloud Skill Badges ({credlyGoogleCloudBadges.length}) &amp; Pathway Credentials
              </h2>
              <p className="mt-2 text-slate-400 text-xs sm:text-sm leading-relaxed">
                Verified practical lab assessments and pathway badges on Credly — kept distinct from proctored certification exams.
              </p>
            </div>

            <a
              href={profile.credly}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-sky-500/30 bg-sky-500/10 text-sky-300 hover:bg-sky-500/20 font-mono text-xs transition-colors self-start md:self-auto"
            >
              <span>Verify on Credly</span>
              <ExternalLink size={13} />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {credlyGoogleCloudBadges.map((badge) => (
              <a
                key={badge.name}
                href={badge.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group editorial-surface rounded-xl p-4 flex items-center gap-4 hover:border-sky-500/45 transition-colors"
              >
                <div className="relative w-14 h-14 shrink-0 rounded-lg bg-[#06080A]/80 border border-white/[0.06] p-1">
                  <Image
                    src={badge.imageUrl}
                    alt={badge.name}
                    width={56}
                    height={56}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                    <span className="text-sky-400 uppercase">{badge.domain}</span>
                    <span className="text-slate-400">{badge.issued}</span>
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-100 group-hover:text-sky-300 transition-colors leading-snug line-clamp-2">
                    {badge.name}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono text-slate-400 group-hover:text-sky-300 transition-colors">
                    <span>Verify on Credly</span>
                    <ExternalLink size={10} />
                  </span>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {credlyEventAndPathwayBadges.map((badge) => (
              <a
                key={badge.name}
                href={badge.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group editorial-surface rounded-xl p-4 flex items-center gap-4 hover:border-emerald-500/45 transition-colors"
              >
                <div className="relative w-14 h-14 shrink-0 rounded-lg bg-[#06080A]/80 border border-white/[0.06] p-1">
                  <Image
                    src={badge.imageUrl}
                    alt={badge.name}
                    width={56}
                    height={56}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                    <span className="text-emerald-400 uppercase">
                      {badge.vendor} &middot; {badge.domain}
                    </span>
                    <span className="text-slate-400 shrink-0">{badge.issued}</span>
                  </div>
                  <div className="text-sm font-semibold text-white group-hover:text-emerald-300 transition-colors mt-0.5">
                    {badge.name}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono text-slate-400 group-hover:text-emerald-300 transition-colors mt-1">
                    <span>Verify on Credly</span>
                    <ExternalLink size={10} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <CertificationModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
    </div>
  );
}
