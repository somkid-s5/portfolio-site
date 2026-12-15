export interface CloudDeploymentGuide {
  badgeLabel: string;
  cardBadge: string;
  title: string;
  regionLabel: string;
  url: string;
  ctaLabel: string;
  sidebarLabel: string;
  availabilityNote: string;
  diagramSrc: string;
  diagramAlt: string;
  highlights: string[];
  services: string[];
}

export interface DemoGuide {
  badgeLabel: string;
  ctaLabel: string;
  resetNote: string;
  quickTrySteps: string[];
  cloudDeployment?: CloudDeploymentGuide;
}

const DEMO_GUIDES: Record<string, DemoGuide> = {
  'blog-app': {
    badgeLabel: 'Live Full-Stack Demo',
    ctaLabel: 'Launch Interactive Demo',
    resetNote: 'Shared Supabase demo · Auto-resets daily at 03:00 (UTC+7)',
    quickTrySteps: [
      'Click "1-Click Demo Login (Somkid Editorial)" or sign up your own test account.',
      'Write and publish a new article using the Tiptap rich-text editor.',
      'Test likes, bookmarks, comments, and dark/light editorial reading modes.',
    ],
  },
  'memory-sprint': {
    badgeLabel: 'Live Interactive App',
    ctaLabel: 'Launch Interactive Demo',
    resetNote: 'Runs 100% in browser · Progress saved locally',
    quickTrySteps: [
      'Pick image count (12–24) and memorize/recall timers.',
      'Memorize the sequence, then recall via Thai-IME fast typing or HTML5 Canvas drawing.',
      'Review the 2-stage auto-graded scorecard and export your PNG result card.',
    ],
  },
  infrahealth: {
    badgeLabel: 'Interactive Web Demo',
    ctaLabel: 'Launch Interactive Demo',
    resetNote: 'Simulated morning health-check walkthrough for the Windows desktop app',
    quickTrySteps: [
      'Open the interactive web walkthrough to explore the morning-round dashboard.',
      'Inspect simulated Server Memory, Active Directory, and Oracle DB checks.',
      'Review report export previews and Windows preview release details.',
    ],
  },
  'it-asset-inventory': {
    badgeLabel: 'Live Full-Stack Demo',
    ctaLabel: 'Launch Interactive Demo',
    resetNote: '24/7 Vercel Demo · Auto-resets daily at 03:00 (UTC+7)',
    quickTrySteps: [
      'Use 1-Click Login to switch between Admin, Editor, and Viewer roles.',
      'Browse servers, VMs, databases, and encrypted credentials with RBAC.',
      'Create or edit an asset and inspect the audit log trail.',
    ],
    cloudDeployment: {
      badgeLabel: 'GCP Architecture Case Study',
      cardBadge: 'GCP Deployed',
      title: 'Enterprise Cloud Deployment on Google Cloud (GCP)',
      regionLabel: 'asia-southeast1 (Singapore)',
      url: 'https://infrapilot.smart-th.com',
      ctaLabel: 'Open GCP Live Environment',
      sidebarLabel: 'GCP Environment (On-Demand)',
      availabilityNote:
        'FinOps On-Demand · Cloud SQL & Bastion are paused when idle and spun up for technical interviews. Use the 24/7 Vercel Demo above for instant anytime access.',
      diagramSrc: '/images/infrapilot-gcp-architecture.png',
      diagramAlt:
        'InfraPilot Bank-Grade Google Cloud Architecture showing Global HTTPS Load Balancer, Cloud Armor WAF, Cloud Run Frontend & Backend, Direct VPC Egress, Custom VPC, Private-IP Cloud SQL PostgreSQL 15, IAP Bastion Host, Secret Manager, and Cloud Monitoring',
      highlights: [
        'Global External HTTPS Load Balancer + Cloud Armor WAF (SQLi/XSS Deny 403) with Google-managed TLS and path-based routing (/* and /api/*).',
        'Serverless Cloud Run services (Next.js + NestJS) with isolated Least Privilege Service Accounts and a dedicated Cloud Run Job for Prisma migrations.',
        'Custom VPC (infrapilot-vpc) with Cloud SQL PostgreSQL 15 restricted to Private IP only (10.20.0.3, zero Public IP), connected via Direct VPC Egress and Private Services Access.',
        'Zero-Trust admin access via Identity-Aware Proxy (IAP) SSH tunnel to a private GCE Bastion Host (no external IP, no public port 22).',
        'Secret Manager for encrypted credentials/keys and Cloud Monitoring Uptime Check (/api/health/ready) with email alerting and $50 FinOps budget guardrail.',
      ],
      services: [
        'Cloud Run',
        'Cloud SQL (Private IP)',
        'Custom VPC',
        'Direct VPC Egress',
        'HTTPS Load Balancer',
        'Cloud Armor WAF',
        'Secret Manager',
        'IAP Bastion',
        'Artifact Registry',
        'Cloud Monitoring',
      ],
    },
  },
  'line-archive': {
    badgeLabel: 'Live Edge Demo',
    ctaLabel: 'Launch Interactive Demo',
    resetNote: 'Cloudflare Workers + D1 SQLite demo · Auto-resets daily at 03:00 (UTC+7)',
    quickTrySteps: [
      'Browse pre-seeded LINE chat rooms in the LINE-style simulator.',
      'Search messages, filter by sender/date, and inspect the Media Gallery.',
      'Import a sample chat export file to test real-time parsing.',
    ],
  },
  nyra: {
    badgeLabel: 'Interactive Terminal',
    ctaLabel: 'Launch Interactive Demo',
    resetNote: 'Client-side terminal simulator modeling NYRA CLI & Ratatui TUI',
    quickTrySteps: [
      'Run `nyra tools list`, `nyra sys disk`, or `nyra net ping` in the web terminal.',
      'Switch between the 4 built-in cyberpunk TUI themes.',
      'Execute a sample TOML workflow via `nyra workflow run-file`.',
    ],
  },
};

export function getDemoGuide(
  slug: string,
  demoUrl?: string | null,
): DemoGuide | null {
  if (!demoUrl || !demoUrl.trim()) {
    return null;
  }
  return DEMO_GUIDES[slug] ?? null;
}
