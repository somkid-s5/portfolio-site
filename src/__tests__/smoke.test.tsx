import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import ProjectCard from '@/components/features/projects/ProjectCard';
import { getDemoGuide } from '@/lib/demoGuides';
import {
  credlyEventAndPathwayBadges,
  experiences,
  profile,
  skillGroups,
  sortProjectsForShowcase,
} from '@/lib/profileData';
import { formatCertPeriod, getCredentialHref } from '@/lib/certification-utils';
import type { Project } from '@/types/project';

// Mock next/navigation
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
  }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
}));

const makeProject = (overrides: Partial<Project>): Project => ({
  id: '1',
  title: 'Test Project',
  description: 'A test project description',
  slug: 'test-project',
  status: 'done',
  tech_stack: ['Go', 'Svelte'],
  cover_image_url: '/work/infrahealth.webp',
  github_url: 'https://github.com/somkid-s5/test',
  demo_url: 'https://smart-th.com',
  started_at: null,
  finished_at: null,
  created_at: '2026-01-01T00:00:00Z',
  updated_at: '2026-01-01T00:00:00Z',
  content_md: null,
  published_at: '2026-01-01T00:00:00Z',
  category: 'Operations',
  key_features: [],
  ...overrides,
});

describe('ProjectCard', () => {
  it('renders project title and Supabase category', () => {
    render(<ProjectCard project={makeProject({ title: 'InfraHealth', category: 'Operations' })} />);
    expect(screen.getByText('InfraHealth')).toBeDefined();
    expect(screen.getByText('Operations')).toBeDefined();
  });

  it('renders tech stack badges', () => {
    render(<ProjectCard project={makeProject({ tech_stack: ['Go', 'Svelte', 'Wails'] })} />);
    expect(screen.getByText('Go')).toBeDefined();
    expect(screen.getByText('Svelte')).toBeDefined();
    expect(screen.getByText('Wails')).toBeDefined();
  });

  it('shows interactive demo badge only when slug has guide and demo_url is set', () => {
    render(
      <ProjectCard
        project={makeProject({
          slug: 'blog-app',
          demo_url: 'https://demo-blog.smart-th.com',
        })}
      />,
    );
    expect(screen.getByText('Live Full-Stack Demo')).toBeDefined();
    expect(screen.getByText('Launch Demo')).toBeDefined();
    expect(getDemoGuide('it-asset-inventory', null)).toBeNull();
  });
});

describe('sortProjectsForShowcase', () => {
  it('places flagship projects ahead of newer general entries', () => {
    const projects = [
      makeProject({ id: '1', slug: 'to-do-app', published_at: '2026-12-01T10:00:00Z' }),
      makeProject({ id: '2', slug: 'it-asset-inventory', published_at: '2025-01-01T10:00:00Z' }),
      makeProject({ id: '3', slug: 'infrahealth', published_at: '2025-01-01T10:00:00Z' }),
    ];

    const sorted = sortProjectsForShowcase(projects);
    expect(sorted.map((p) => p.slug)).toEqual(['infrahealth', 'it-asset-inventory', 'to-do-app']);
  });
});

describe('formatCertPeriod', () => {
  it('formats issue and expiry range', () => {
    expect(
      formatCertPeriod({
        issue_date: '2025-12-17',
        expiry_date: '2027-12-17',
        notes: null,
      }),
    ).toBe('Dec 2025 – Dec 2027');
  });

  it('formats single issue date without N/A', () => {
    expect(
      formatCertPeriod({
        issue_date: '2024-12-01',
        expiry_date: null,
        notes: null,
      }),
    ).toBe('Dec 2024');
  });

  it('only builds Credly URLs for UUID credential IDs when credential_url is absent', () => {
    expect(
      getCredentialHref({
        credential_url: null,
        credential_id: '324587005OCI25FNDCFA',
      }),
    ).toBeNull();
    expect(
      getCredentialHref({
        credential_url: null,
        credential_id: 'c563d84b-cc15-4bb5-bb9d-4e7750b9ae7a',
      }),
    ).toBe('https://www.credly.com/badges/c563d84b-cc15-4bb5-bb9d-4e7750b9ae7a');
  });
});

describe('profileData hygiene', () => {
  it('uses canonical www.smart-th.com URL and anonymized enterprise client label', () => {
    expect(profile.website).toBe('https://www.smart-th.com');
    expect(profile.summary).not.toMatch(/Hyper-V/i);
    expect(experiences[0]?.clientSite).toBe(
      'Large Government Agency — Enterprise Data Center Operations',
    );
  });

  it('excludes event badges and separates production vs learning skill tiers', () => {
    expect(credlyEventAndPathwayBadges.some((b) => /AI Skills Fest/i.test(b.name))).toBe(false);
    expect(skillGroups.some((g) => g.tier === 'production')).toBe(true);
    expect(skillGroups.some((g) => g.tier === 'learning')).toBe(true);
    expect(skillGroups.some((g) => g.id === 'hardware-storage')).toBe(true);
    const cloudGroup = skillGroups.find((g) => g.id === 'cloud-foundations');
    expect(cloudGroup?.items.some((item) => /Azure/i.test(item))).toBe(false);
  });
});
