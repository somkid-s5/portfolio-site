import { CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { Certification } from '@/types/certification';

export type CertGroup = 'certifications' | 'training' | 'competition';

export const getVendorColor = (vendor: string) => {
  const v = (vendor || '').toLowerCase();
  if (v.includes('oracle')) return 'text-red-400';
  if (v.includes('fortinet')) return 'text-rose-400';
  if (v.includes('google') || v.includes('gcp')) return 'text-sky-400';
  if (v.includes('aws') || v.includes('amazon')) return 'text-amber-400';
  if (v.includes('ncsa') || v.includes('thnca')) return 'text-teal-300';
  if (v.includes('udemy')) return 'text-violet-400';
  if (v.includes('vmware')) return 'text-blue-400';
  if (v.includes('comptia') || v.includes('isc2')) return 'text-emerald-400';
  return 'text-emerald-400';
};

export const getBorderColor = (vendor: string) => {
  const v = (vendor || '').toLowerCase();
  if (v.includes('oracle')) return 'hover:border-red-500/45';
  if (v.includes('fortinet')) return 'hover:border-rose-500/45';
  if (v.includes('google') || v.includes('gcp')) return 'hover:border-sky-500/45';
  if (v.includes('aws') || v.includes('amazon')) return 'hover:border-amber-500/45';
  if (v.includes('ncsa') || v.includes('thnca')) return 'hover:border-teal-400/45';
  if (v.includes('udemy')) return 'hover:border-violet-500/45';
  if (v.includes('vmware')) return 'hover:border-blue-500/45';
  return 'hover:border-emerald-500/45';
};

export const getCertGroup = (
  cert: Pick<Certification, 'category' | 'cert_type'>,
): CertGroup => {
  const cat = (cert.category || '').toLowerCase();
  if (cat.includes('competition') || cert.cert_type === 'other') {
    return 'competition';
  }
  if (cat.includes('training') || cert.cert_type === 'training') {
    return 'training';
  }
  return 'certifications';
};

export const getStatusConfig = (status: string) => {
  switch (status) {
    case 'passed':
      return {
        text: 'VERIFIED',
        color: 'text-emerald-400',
        icon: CheckCircle,
        shadow: 'drop-shadow-[0_0_5px_rgba(52,211,153,0.6)]',
      };
    case 'in_progress':
      return {
        text: 'IN PROGRESS',
        color: 'text-amber-400',
        icon: Clock,
        shadow: 'drop-shadow-[0_0_5px_rgba(251,191,36,0.6)]',
      };
    default:
      return {
        text: status.toUpperCase(),
        color: 'text-slate-400',
        icon: AlertCircle,
        shadow: '',
      };
  }
};

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const getCredentialHref = (
  cert: Pick<Certification, 'credential_url' | 'credential_id'>,
) => {
  if (cert.credential_url) return cert.credential_url;
  if (cert.credential_id && UUID_PATTERN.test(cert.credential_id)) {
    return `https://www.credly.com/badges/${cert.credential_id}`;
  }
  return null;
};

const MONTH_FORMATTER = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

export const formatCertDate = (dateValue?: string | null): string | null => {
  if (!dateValue) return null;
  const parsed = new Date(dateValue);
  if (Number.isNaN(parsed.getTime())) return null;
  return MONTH_FORMATTER.format(parsed);
};

export const formatCertPeriod = (
  cert: Pick<Certification, 'issue_date' | 'expiry_date' | 'notes'>,
): string => {
  const issued = formatCertDate(cert.issue_date);
  const expires = formatCertDate(cert.expiry_date);

  if (issued && expires) {
    return `${issued} – ${expires}`;
  }
  if (issued) {
    return issued;
  }
  if (expires) {
    return `Valid through ${expires}`;
  }
  if (cert.notes) {
    return cert.notes;
  }
  return 'Completed';
};
