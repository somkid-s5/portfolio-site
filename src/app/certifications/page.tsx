import React from 'react';
import type { Metadata } from 'next';
import CertificationsClient from '@/components/features/certifications/CertificationsClient';

import { Certification } from '@/types/certification';
import { PUBLIC_CERTIFICATION_STATUSES } from '@/lib/public-content';
import { supabase } from '@/lib/supabase';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Certifications & Cloud Training',
  description:
    'Verified certifications, passed Oracle/Fortinet exams, cloud architecture bootcamps, and Google Cloud practical skill badges for Somkid Sodsai.',
  alternates: {
    canonical: 'https://www.smart-th.com/certifications',
  },
};

export default async function CertificationsPage() {
  let certifications: Certification[] = [];

  try {
    const { data, error } = await supabase
      .from('certs')
      .select('*')
      .in('status', [...PUBLIC_CERTIFICATION_STATUSES])
      .order('issue_date', { ascending: false });

    if (error) {
      console.error('Error fetching certifications:', error);
    } else {
      certifications = data || [];
    }
  } catch (err) {
    console.error('Unexpected error fetching certifications:', err);
  }

  return <CertificationsClient initialCertifications={certifications} />;
}
