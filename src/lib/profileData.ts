import type { Project } from '@/types/project';

export interface HeroMetric {
  value: string;
  label: string;
  detail: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  current?: boolean;
  clientSite?: string;
  achievements?: string[];
  responsibilities: string[];
  tags: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  major: string;
  period: string;
  gpax: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  tier: 'production' | 'learning';
  items: string[];
}

export interface OperatingPillar {
  title: string;
  description: string;
  tags: string[];
}

export const profile = {
  name: 'Somkid Sodsai',
  handle: 'SMART',
  role: 'System Administrator',
  subtitle: 'Infrastructure & Cloud',
  location: 'Bangkok, Thailand',
  email: 'somkids.sodsai@gmail.com',
  github: 'https://github.com/somkid-s5',
  linkedin: '' as string,
  credly: 'https://www.credly.com/users/somkid-sodsai.cc51961a',
  docs: 'https://doc.smart-th.com',
  website: 'https://www.smart-th.com',
  resumeUrl: '/resume.pdf',
  summary:
    'System Administrator with 2+ years of enterprise data center experience managing 250+ virtual machines, 50+ physical servers, enterprise storage and backup systems. Skilled in VMware vSphere, Windows Server, Linux, Solaris, FC SAN, Oracle DB, backup and recovery, PowerShell/Bash automation, and foundational OCI, AWS and GCP.',
} as const;

export const heroMetrics: HeroMetric[] = [
  {
    value: '2+ Years',
    label: 'Infrastructure Ops',
    detail: 'Enterprise data center operations',
  },
  {
    value: '250+',
    label: 'Virtual Machines',
    detail: 'Plus 50+ physical servers',
  },
  {
    value: '3,000+',
    label: 'AD Endpoints',
    detail: 'First client-wide domain rollout',
  },
  {
    value: '3.63',
    label: 'B.Sc. ICT GPAX',
    detail: 'Network & Cyber Security',
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'yip-in-tsoi',
    role: 'System Administrator',
    company: 'Yip In Tsoi Next Company Limited',
    period: 'Jul 2024 – Present',
    current: true,
    clientSite: 'Large Government Agency — Enterprise Data Center Operations',
    achievements: [
      'Resolved Fibre Channel SAN path and zoning faults during electrical maintenance, restoring ESXi storage access and affected VM services.',
      'Executed domain joins, user data migration, application compatibility, and domain trust troubleshooting during the client’s first Active Directory rollout for 3,000+ endpoints.',
      'Recovered a degraded ZFS storage pool on an Oracle SPARC T8-1 server, replacing the failed disk and restoring redundancy.',
      'Created and tested a P2V virtual machine copy of a legacy Windows Server 2008 R2 physical server using Disk2vhd and StarWind V2V Converter, verifying OS boot and application operation.',
    ],
    responsibilities: [
      'Administer VMware vSphere across multiple vCenters: VM provisioning, patching, snapshots, and compute/storage resource expansion.',
      'Administer Windows Server, Linux, and Oracle Solaris 11.4; manage Active Directory accounts, IIS, domain trusts, and Group Policy testing.',
      'Maintain 50+ physical servers (HPE, Dell, Lenovo, and Oracle SPARC) via iLO, iDRAC, XCC, ILOM, and IPMI, including hardware troubleshooting.',
      'Maintain enterprise storage arrays (HPE 3PAR, NetApp) and Fibre Channel SAN switches, including disk replacement, zoning, and path troubleshooting.',
      'Monitor infrastructure health with Checkmk; inspect backup appliances, verify Veritas NetBackup jobs, and execute data/VM restores.',
      'Administer Oracle Database 12c/19c (installation, RMAN backup/recovery, Data Pump, users, tablespaces) and support a 12c-to-19c migration in a test environment.',
      'Troubleshoot on-premises applications and automate log cleanup, backup log collection, and daily health checks with PowerShell and Bash.',
    ],
    tags: [
      'VMware vSphere',
      'Windows Server & AD',
      'Linux & Solaris 11.4',
      'HPE 3PAR & NetApp',
      'OOB (iLO/iDRAC/ILOM)',
      'Oracle DB 12c/19c',
      'Checkmk & NetBackup',
    ],
  },
  {
    id: 'ntt-thailand',
    role: 'Technical Services Intern',
    company: 'NTT (Thailand) Limited',
    period: 'Nov 2023 – Feb 2024',
    current: false,
    responsibilities: [
      'Installed and configured Cisco routers, switches, and wireless access points on-site according to enterprise network designs.',
    ],
    tags: ['Cisco Routing & Switching', 'Wireless AP', 'On-site Deployment'],
  },
];

export const education: EducationItem = {
  degree: 'B.Sc. in Information and Communication Technology (ICT)',
  institution: 'Ubon Ratchathani University',
  major: 'Network Technology and Cyber Security',
  period: '2020 – 2024',
  gpax: '3.63',
};

export const skillGroups: SkillGroup[] = [
  {
    id: 'systems',
    title: 'Systems & Identity',
    subtitle: 'OS administration & directory services',
    tier: 'production',
    items: [
      'Windows Server',
      'Linux',
      'Oracle Solaris 11.4',
      'Active Directory',
      'Group Policy (GPO)',
      'IIS',
    ],
  },
  {
    id: 'virtualization',
    title: 'Virtualization',
    subtitle: 'Multi-vCenter compute & migrations',
    tier: 'production',
    items: [
      'VMware vSphere',
      'ESXi & Multi-vCenter',
      'VM Provisioning',
      'Snapshots & Patching',
      'P2V Migration',
    ],
  },
  {
    id: 'hardware-storage',
    title: 'Hardware, Storage & SAN',
    subtitle: 'Out-of-band management & enterprise arrays',
    tier: 'production',
    items: [
      'HPE iLO',
      'Dell iDRAC',
      'Lenovo XCC',
      'Oracle ILOM & IPMI',
      'Out-of-Band Management',
      'HPE 3PAR',
      'NetApp',
      'Fibre Channel SAN',
      'SAN Zoning',
    ],
  },
  {
    id: 'monitoring-db',
    title: 'Monitoring, Backup & Databases',
    subtitle: 'Observability, DR & RDBMS',
    tier: 'production',
    items: [
      'Checkmk',
      'Veritas NetBackup',
      'Oracle Database 12c / 19c',
      'RMAN & Data Pump',
      'Microsoft SQL Server',
      'PostgreSQL & SQLite',
    ],
  },
  {
    id: 'automation-dev',
    title: 'Development & Automation',
    subtitle: 'Operations scripting & internal tooling',
    tier: 'production',
    items: [
      'PowerShell',
      'Bash',
      'Python',
      'Go / Wails',
      'Svelte',
      'Next.js & NestJS',
      'Git',
    ],
  },
  {
    id: 'networking-security',
    title: 'Networking & Security',
    subtitle: 'Enterprise connectivity & firewall fundamentals',
    tier: 'production',
    items: [
      'TCP/IP',
      'Cisco Routing & Switching',
      'Wireless AP Deployment',
      'DNS / NTP / TLS',
      'Fortinet Security (FCA / FCF)',
    ],
  },
  {
    id: 'cloud-foundations',
    title: 'Cloud Platforms',
    subtitle: 'Certifications, bootcamps & structured labs',
    tier: 'learning',
    items: [
      'Oracle Cloud Infrastructure (OCI Certified)',
      'AWS (Architecting on AWS Bootcamp)',
      'Google Cloud (Advanced Architecture & Skill Badges)',
    ],
  },
  {
    id: 'containers-labs',
    title: 'Containers & Modern Ops',
    subtitle: 'Hands-on labs & portfolio engineering',
    tier: 'learning',
    items: [
      'Docker (Labs & Portfolio)',
      'Kubernetes / GKE (Skill Badges)',
      'Linux Hardening & Nginx',
      'GitHub Actions CI',
    ],
  },
];

export const languages = [
  { name: 'Thai', level: 'Native' },
  { name: 'English', level: 'Technical Reading' },
] as const;

export const operatingPillars: OperatingPillar[] = [
  {
    title: 'Production Reliability First',
    description:
      'Day-to-day operations across 250+ virtual machines, 50+ physical servers, enterprise storage (HPE 3PAR, NetApp, FC SAN), Active Directory, and Oracle databases, with a focus on uptime, recovery, and change verification.',
    tags: ['vSphere', 'FC SAN & ZFS', 'NetBackup'],
  },
  {
    title: 'Automate the Morning Round',
    description:
      'Replacing repetitive manual checks with PowerShell, Bash, and custom read-only desktop tooling like InfraHealth so issues are caught early with audit history.',
    tags: ['PowerShell', 'Bash', 'Go & Wails'],
  },
  {
    title: 'Documented Systems & Tooling',
    description:
      'Connecting physical servers, vCenter VMs, databases, and runbooks inside unified registries and technical documentation hubs for clean team handover.',
    tags: ['SysOps Registry', 'RBAC', 'Nextra Docs'],
  },
];

export const FLAGSHIP_PROJECT_SLUGS = [
  'infrahealth',
  'it-asset-inventory',
  'blog-app',
  'line-archive',
  'nyra',
  'memory-sprint',
  'portfolio-lab',
] as const;

const FLAGSHIP_PRIORITY = new Map<string, number>(
  FLAGSHIP_PROJECT_SLUGS.map((slug, index) => [slug, index]),
);

export function sortProjectsForShowcase(projects: Project[]): Project[] {
  return [...projects].sort((a, b) => {
    const rankA = FLAGSHIP_PRIORITY.get(a.slug) ?? Number.MAX_SAFE_INTEGER;
    const rankB = FLAGSHIP_PRIORITY.get(b.slug) ?? Number.MAX_SAFE_INTEGER;

    if (rankA !== rankB) {
      return rankA - rankB;
    }

    const timeA = Date.parse(a.published_at || a.created_at || '') || 0;
    const timeB = Date.parse(b.published_at || b.created_at || '') || 0;
    return timeB - timeA;
  });
}

export interface CredlySkillBadge {
  name: string;
  vendor: 'Google Cloud' | 'Microsoft' | 'Fortinet';
  issued: string;
  domain: string;
  imageUrl: string;
  verifyUrl: string;
}

export const credlyGoogleCloudBadges: CredlySkillBadge[] = [
  {
    name: 'Configure Service Accounts and IAM Roles for Google Cloud Skill Badge',
    vendor: 'Google Cloud',
    issued: 'Apr 2026',
    domain: 'IAM',
    imageUrl: 'https://images.credly.com/images/374800df-53a7-407e-b660-1efa73da122a/image.png',
    verifyUrl: 'https://www.credly.com/badges/3cfae2c0-c657-427d-94bf-02e637451e9d/public_url',
  },
  {
    name: 'Deploy Kubernetes Applications on Google Cloud Skill Badge',
    vendor: 'Google Cloud',
    issued: 'Apr 2026',
    domain: 'Kubernetes',
    imageUrl: 'https://images.credly.com/images/f0388a0c-130f-47cd-8750-d6357e907e58/image.png',
    verifyUrl: 'https://www.credly.com/badges/7ad1cec5-1add-4491-8df9-860b72db88e3/public_url',
  },
  {
    name: 'Manage Kubernetes in Google Cloud Skill Badge',
    vendor: 'Google Cloud',
    issued: 'Apr 2026',
    domain: 'Kubernetes',
    imageUrl: 'https://images.credly.com/images/20cd679d-43c3-460e-979a-8feba38eaba6/image.png',
    verifyUrl: 'https://www.credly.com/badges/1b682840-54f3-4de5-af12-4867342ba1d8/public_url',
  },
  {
    name: 'Monitor and Log with Google Cloud Operations Suite Skill Badge',
    vendor: 'Google Cloud',
    issued: 'Apr 2026',
    domain: 'Monitoring',
    imageUrl: 'https://images.credly.com/images/030ef753-5a56-4a6b-887a-a329a1b0c986/image.png',
    verifyUrl: 'https://www.credly.com/badges/766ad4b3-1a5b-4eae-8a66-0164787aedcd/public_url',
  },
  {
    name: 'Monitoring in Google Cloud Skill Badge',
    vendor: 'Google Cloud',
    issued: 'Apr 2026',
    domain: 'Monitoring',
    imageUrl: 'https://images.credly.com/images/5a9654e8-37e5-4043-8a94-eeb0f98a2a9c/image.png',
    verifyUrl: 'https://www.credly.com/badges/f0d7810c-380d-448f-a24a-87cbe96caa0f/public_url',
  },
  {
    name: 'Implement Cloud Security Fundamentals on Google Cloud Skill Badge',
    vendor: 'Google Cloud',
    issued: 'Apr 2026',
    domain: 'Security',
    imageUrl: 'https://images.credly.com/images/f1dbea96-0ef4-4857-bb85-3d208a82de10/image.png',
    verifyUrl: 'https://www.credly.com/badges/b1f040d1-0c16-4dd8-b0ff-0759904f17d5/public_url',
  },
  {
    name: 'Mitigate Threats and Vulnerabilities with Security Command Center Skill Badge',
    vendor: 'Google Cloud',
    issued: 'Apr 2026',
    domain: 'Security',
    imageUrl: 'https://images.credly.com/images/122ab775-7bbd-4167-a3b5-5dd92b4e02f6/image.png',
    verifyUrl: 'https://www.credly.com/badges/093abfc4-9eff-4589-913b-d12464d816e2/public_url',
  },
  {
    name: 'The Basics of Google Cloud Compute Skill Badge',
    vendor: 'Google Cloud',
    issued: 'Apr 2026',
    domain: 'Compute',
    imageUrl: 'https://images.credly.com/images/7623fefd-ebbd-4d8f-a053-f41dca852d9e/image.png',
    verifyUrl: 'https://www.credly.com/badges/260a50e3-6d56-4c21-b204-42b28aeddbcd/public_url',
  },
  {
    name: 'Develop Serverless Applications on Cloud Run Skill Badge',
    vendor: 'Google Cloud',
    issued: 'Apr 2026',
    domain: 'Cloud Run',
    imageUrl: 'https://images.credly.com/images/71b9b0df-64f1-4c0a-867f-942e2a5a5a14/image.png',
    verifyUrl: 'https://www.credly.com/badges/45d871af-74fd-4505-b1d9-b9d2dc7caac2/public_url',
  },
  {
    name: 'Build Serverless Applications with Cloud Run Functions',
    vendor: 'Google Cloud',
    issued: 'Apr 2026',
    domain: 'Serverless',
    imageUrl: 'https://images.credly.com/images/68d09678-1374-4c02-a021-13657a5431c7/blob',
    verifyUrl: 'https://www.credly.com/badges/0eb3a2d4-4f7e-4ef3-8ba0-fa0ad43fe10c/public_url',
  },
  {
    name: 'Use APIs to Work with Cloud Storage Skill Badge',
    vendor: 'Google Cloud',
    issued: 'Apr 2026',
    domain: 'Storage',
    imageUrl: 'https://images.credly.com/images/0c6a247d-8bbd-407b-8f83-dd863d251587/image.png',
    verifyUrl: 'https://www.credly.com/badges/92ff3013-36da-41bb-bd78-0000483e2e6b/public_url',
  },
  {
    name: 'Prompt Design in Vertex AI Skill Badge',
    vendor: 'Google Cloud',
    issued: 'Apr 2026',
    domain: 'GenAI',
    imageUrl: 'https://images.credly.com/images/cef82b2e-970a-4318-8e59-c3e26b7f5c19/image.png',
    verifyUrl: 'https://www.credly.com/badges/0da60c80-1988-4362-bf51-03785604918b/public_url',
  },
  {
    name: 'Enhance Gemini Model Capabilities',
    vendor: 'Google Cloud',
    issued: 'Apr 2026',
    domain: 'GenAI',
    imageUrl: 'https://images.credly.com/images/9e6cd82e-c95d-4ffe-8190-32fdf032a4cb/blob',
    verifyUrl: 'https://www.credly.com/badges/12dc7c39-36ac-4a93-a4ff-95cab4507b59/public_url',
  },
  {
    name: 'Develop GenAI Apps with Gemini and Streamlit Skill Badge',
    vendor: 'Google Cloud',
    issued: 'Apr 2026',
    domain: 'GenAI',
    imageUrl: 'https://images.credly.com/images/1dbef1bd-cdb0-40e1-bff4-8200448c3161/blob',
    verifyUrl: 'https://www.credly.com/badges/94444dae-46bd-4a2b-a0e8-734438121537/public_url',
  },
  {
    name: 'Kickstarting Application Development with Gemini Code Assist',
    vendor: 'Google Cloud',
    issued: 'Aug 2026',
    domain: 'AI Coding',
    imageUrl: 'https://images.credly.com/images/5b6ab4b6-1a55-4976-a8e3-f05cbf37c4d3/blob',
    verifyUrl: 'https://www.credly.com/badges/8f78b774-58a6-4f96-9228-7bc19b99829b/public_url',
  },
];

export const credlyEventAndPathwayBadges: CredlySkillBadge[] = [
  {
    name: 'Fortinet NSE 3 Certified in Cybersecurity',
    vendor: 'Fortinet',
    issued: 'Dec 2025 – Dec 2027',
    domain: 'FCA/FCF Pathway',
    imageUrl: 'https://images.credly.com/images/7ca06297-1543-4ed2-b9fc-7f0af8635700/blob',
    verifyUrl: 'https://www.credly.com/badges/e61dcc9d-1eca-42bf-a58b-5dc18b8a0c42/public_url',
  },
  {
    name: 'Fortinet NSE 2 Certified in Cybersecurity',
    vendor: 'Fortinet',
    issued: 'Dec 2025 – Dec 2027',
    domain: 'FCA/FCF Pathway',
    imageUrl: 'https://images.credly.com/images/a30952f3-f354-4233-b02a-690ffe95d190/blob',
    verifyUrl: 'https://www.credly.com/badges/2b1afafb-6054-4bd6-8cdc-c4518e0cb1ba/public_url',
  },
  {
    name: 'Fortinet NSE 1 Certified in Cybersecurity',
    vendor: 'Fortinet',
    issued: 'Dec 2025 – Dec 2027',
    domain: 'FCA/FCF Pathway',
    imageUrl: 'https://images.credly.com/images/0dc7965b-8507-4312-9c12-1add6c50fa49/blob',
    verifyUrl: 'https://www.credly.com/badges/f7bcfa64-a60c-4098-8bd6-93d71f53a461/public_url',
  },
];
