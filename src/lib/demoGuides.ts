export interface DemoGuide {
  badgeLabel: string;
  ctaLabel: string;
  resetNote: string;
  quickTrySteps: string[];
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
  'portfolio-admin': {
    badgeLabel: 'Interactive Sandbox',
    ctaLabel: 'Launch Interactive Demo',
    resetNote: 'Browser-local sandbox · Safe to create, edit & delete anything',
    quickTrySteps: [
      'Click "1-Click Enter Demo Sandbox" on the login screen.',
      'Create or edit a project in the Tiptap editor with live portfolio preview.',
      'Manage certifications or click "Reset Sandbox" in the top bar anytime.',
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
    resetNote: 'Shared NestJS + PostgreSQL demo · Auto-resets daily at 03:00 (UTC+7)',
    quickTrySteps: [
      'Use 1-Click Login to switch between Admin, Editor, and Viewer roles.',
      'Browse servers, VMs, databases, and encrypted credentials with RBAC.',
      'Create or edit an asset and inspect the audit log trail.',
    ],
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
