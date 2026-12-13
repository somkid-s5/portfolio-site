import { profile } from './profileData';

export type SiteLink = {
  label: string;
  href: string;
  external?: boolean;
};

export const navLinks: SiteLink[] = [
  { label: 'Home', href: '/#home' },
  { label: 'Experience', href: '/#career' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Certifications', href: '/#certifications' },
  { label: 'Contact', href: '/#contact' },
  { label: 'Docs', href: profile.docs, external: true },
];

export const siteConfig = {
  name: 'Somkid Sodsai',
  shortName: 'System Administrator | Infrastructure & Cloud',
  brand: profile.handle,
  description: profile.summary,
  url: profile.website,
  location: profile.location,
  resumePath: profile.resumeUrl,
  keywords: [
    'Somkid Sodsai',
    'System Administrator',
    'Infrastructure Engineer',
    'VMware vSphere',
    'Windows Server',
    'Active Directory',
    'Linux',
    'Oracle Solaris',
    'Oracle Database',
    'SAN Storage',
    'Fibre Channel SAN',
    'HPE 3PAR',
    'NetApp',
    'Out-of-Band Management',
    'HPE iLO',
    'Dell iDRAC',
    'Oracle ILOM',
    'Checkmk',
    'Veritas NetBackup',
    'Cloud Infrastructure',
    'OCI',
    'AWS',
    'GCP',
  ] as string[],
  author: {
    name: profile.name,
    email: profile.email,
    social: {
      github: profile.github,
      linkedin: profile.linkedin,
      credly: profile.credly,
      docs: profile.docs,
      website: profile.website,
    },
  },
} as const;

export type SiteConfig = typeof siteConfig;
