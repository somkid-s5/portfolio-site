import React from 'react';
import type { Metadata } from 'next';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { PUBLIC_PROJECT_STATUSES } from '@/lib/public-content';
import { supabase } from '@/lib/supabase';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Calendar, CheckCircle2, Cloud, ExternalLink, Github, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { getDemoGuide } from '@/lib/demoGuides';
import Footer from '@/components/Footer';

export const revalidate = 60;

interface ProjectDetailProps {
  params: Promise<{ slug: string }>;
}

async function getPublicProject(slug: string) {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('slug', slug)
    .in('status', [...PUBLIC_PROJECT_STATUSES])
    .single();

  if (error || !data) return null;
  return data;
}

export async function generateMetadata({ params }: ProjectDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublicProject(slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  const projectUrl = `https://www.smart-th.com/projects/${project.slug}`;
  const ogImage = project.cover_image_url || '/og-card.png';

  return {
    title: project.title,
    description: project.description,
    alternates: {
      canonical: projectUrl,
    },
    openGraph: {
      title: `${project.title} | Somkid Sodsai`,
      description: project.description,
      url: projectUrl,
      images: [
        {
          url: ogImage,
          width: project.cover_image_url ? 1600 : 1200,
          height: project.cover_image_url ? 900 : 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} | Somkid Sodsai`,
      description: project.description,
      images: [ogImage],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailProps) {
  const { slug } = await params;
  const project = await getPublicProject(slug);

  if (!project) {
    notFound();
  }

  const isActive = project.status === 'in_progress';
  const demoGuide = getDemoGuide(project.slug, project.demo_url);

  return (
    <div className="min-h-screen bg-[#06080A] text-[#F3F5F7] font-sans">
      <main className="pt-28 pb-24 lg:pb-20 px-6 max-w-5xl mx-auto min-h-screen">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-emerald-400 transition-colors mb-8 font-mono text-xs uppercase tracking-wider group"
        >
          <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" />
          <span>Back to Projects</span>
        </Link>

        <div className="mb-10">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 rounded-md text-xs font-mono">
              {project.category || 'Project'}
            </span>
            <span
              className={`px-3 py-1 rounded-md text-xs font-mono border ${
                isActive
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                  : 'bg-white/[0.04] border-white/10 text-slate-300'
              }`}
            >
              {isActive ? 'Active Development' : 'Completed'}
            </span>
            {demoGuide && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/15 border border-emerald-500/35 text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {demoGuide.badgeLabel}
              </span>
            )}
            {demoGuide?.cloudDeployment && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-sky-500/15 border border-sky-500/35 text-sky-300">
                <Cloud size={12} />
                {demoGuide.cloudDeployment.badgeLabel}
              </span>
            )}
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            {project.title}
          </h1>
        </div>

        {project.cover_image_url && (
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0D1117] mb-12">
            <Image
              src={project.cover_image_url}
              alt={project.title}
              fill
              sizes="(max-width: 1024px) 100vw, 960px"
              className="object-cover"
              priority
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            {demoGuide && project.demo_url && (
              <section className="rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.07] p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300">
                    <Sparkles size={14} />
                    <span>Try This Demo in 60 Seconds</span>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-200/80">
                    {demoGuide.resetNote}
                  </span>
                </div>
                <ol className="space-y-2 text-sm text-slate-200">
                  {demoGuide.quickTrySteps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 border border-emerald-500/40 text-[11px] font-mono text-emerald-300 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
                <div className="pt-1">
                  <a
                    href={project.demo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#06080A] text-xs font-mono font-semibold transition-colors"
                  >
                    <ExternalLink size={15} />
                    <span>{demoGuide.ctaLabel}</span>
                  </a>
                </div>
              </section>
            )}
            {demoGuide?.cloudDeployment && (
              <section className="rounded-2xl border border-sky-500/30 bg-sky-500/[0.06] p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-300">
                    <Cloud size={15} />
                    <span>{demoGuide.cloudDeployment.title}</span>
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-sky-500/10 border border-sky-500/30 text-[11px] font-mono text-sky-200">
                    {demoGuide.cloudDeployment.regionLabel}
                  </span>
                </div>

                <a
                  href={demoGuide.cloudDeployment.diagramSrc}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl overflow-hidden border border-white/15 bg-white hover:border-sky-400/60 transition-colors group"
                  title="Click to open full-resolution GCP architecture diagram"
                >
                  <Image
                    src={demoGuide.cloudDeployment.diagramSrc}
                    alt={demoGuide.cloudDeployment.diagramAlt}
                    width={1440}
                    height={860}
                    className="w-full h-auto block"
                  />
                </a>
                <p className="text-[11px] font-mono text-slate-400 -mt-3">
                  Click diagram to inspect full-resolution PNG (2880×1720)
                </p>

                <ul className="space-y-2.5 text-sm text-slate-200">
                  {demoGuide.cloudDeployment.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <ShieldCheck size={16} className="text-sky-400 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {demoGuide.cloudDeployment.services.map((service) => (
                    <span
                      key={service}
                      className="px-2.5 py-1 text-[11px] font-mono bg-[#06080A]/80 text-sky-300 border border-sky-500/25 rounded-md"
                    >
                      {service}
                    </span>
                  ))}
                </div>

                <div className="pt-2 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                  <a
                    href={demoGuide.cloudDeployment.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/40 text-sky-200 text-xs font-mono font-semibold transition-colors shrink-0"
                  >
                    <Cloud size={15} />
                    <span>{demoGuide.cloudDeployment.ctaLabel}</span>
                    <ExternalLink size={13} className="opacity-75" />
                  </a>
                  <p className="text-[11px] font-mono text-slate-400 leading-relaxed">
                    {demoGuide.cloudDeployment.availabilityNote}
                  </p>
                </div>
              </section>
            )}
            <section>
              <h2 className="text-lg md:text-xl font-bold text-white mb-4">Overview</h2>
              <div className="text-sm md:text-base text-slate-300 leading-relaxed space-y-6">
                <p>{project.description}</p>
                {project.content_md && (
                  <div className="editorial-surface rounded-xl p-6 text-sm text-slate-200 leading-relaxed space-y-4">
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        h1: ({ children }) => (
                          <h2 className="text-lg font-bold text-white mt-5 first:mt-0 mb-2">
                            {children}
                          </h2>
                        ),
                        h2: ({ children }) => (
                          <h3 className="text-base font-bold text-white mt-5 first:mt-0 mb-2">
                            {children}
                          </h3>
                        ),
                        h3: ({ children }) => (
                          <h4 className="text-sm font-semibold text-emerald-300 mt-4 first:mt-0 mb-1.5">
                            {children}
                          </h4>
                        ),
                        p: ({ children }) => (
                          <p className="text-slate-300 leading-relaxed">{children}</p>
                        ),
                        ul: ({ children }) => (
                          <ul className="list-disc pl-5 space-y-1.5 text-slate-300">{children}</ul>
                        ),
                        ol: ({ children }) => (
                          <ol className="list-decimal pl-5 space-y-1.5 text-slate-300">
                            {children}
                          </ol>
                        ),
                        li: ({ children }) => <li className="leading-relaxed">{children}</li>,
                        strong: ({ children }) => (
                          <strong className="font-semibold text-white">{children}</strong>
                        ),
                        code: ({ children, className }) => {
                          const isBlock = Boolean(className?.includes('language-'));
                          if (isBlock) {
                            return (
                              <code className="block font-mono text-xs text-emerald-200">
                                {children}
                              </code>
                            );
                          }
                          return (
                            <code className="px-1.5 py-0.5 rounded bg-white/[0.07] border border-white/10 font-mono text-xs text-emerald-300">
                              {children}
                            </code>
                          );
                        },
                        pre: ({ children }) => (
                          <pre className="overflow-x-auto rounded-lg bg-[#06080A] border border-white/10 p-4 my-3">
                            {children}
                          </pre>
                        ),
                        a: ({ href, children }) => (
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2 break-all"
                          >
                            {children}
                          </a>
                        ),
                        blockquote: ({ children }) => (
                          <blockquote className="border-l-2 border-emerald-500/50 pl-4 italic text-slate-300 my-3">
                            {children}
                          </blockquote>
                        ),
                      }}
                    >
                      {project.content_md}
                    </ReactMarkdown>
                  </div>
                )}
              </div>
            </section>

            {project.key_features && project.key_features.length > 0 && (
              <section>
                <h2 className="text-lg md:text-xl font-bold text-white mb-4">Key Capabilities</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {project.key_features.map((feature: string, index: number) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 editorial-surface p-4 rounded-xl"
                    >
                      <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                      <span className="text-slate-200 text-xs sm:text-sm leading-relaxed">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="space-y-6">
            <div className="editorial-surface rounded-2xl p-6 space-y-6 lg:sticky lg:top-28">
              <div>
                <h3 className="text-xs font-mono text-slate-400 mb-3.5 uppercase tracking-wider">
                  Project Links
                </h3>
                <div className="flex flex-col gap-2.5">
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono flex items-center justify-center gap-2 w-full py-3 bg-[#06080A] hover:bg-white/[0.06] border border-white/15 hover:border-emerald-500/40 text-white rounded-xl transition-colors"
                    >
                      <Github size={16} />
                      <span>Source Code</span>
                      <ExternalLink size={13} className="opacity-60" />
                    </a>
                  )}
                  {project.demo_url && (
                    <a
                      href={project.demo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono font-semibold flex items-center justify-center gap-2 w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-[#06080A] rounded-xl transition-colors"
                    >
                      <ExternalLink size={16} />
                      <span>{demoGuide ? demoGuide.ctaLabel : 'Live Demo'}</span>
                    </a>
                  )}
                  {demoGuide?.cloudDeployment && (
                    <a
                      href={demoGuide.cloudDeployment.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono font-medium flex items-center justify-center gap-2 w-full py-3 bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/35 text-sky-300 rounded-xl transition-colors"
                    >
                      <Cloud size={15} />
                      <span>{demoGuide.cloudDeployment.sidebarLabel}</span>
                      <ExternalLink size={13} className="opacity-70" />
                    </a>
                  )}
                </div>
              </div>

              {project.tech_stack && project.tech_stack.length > 0 && (
                <>
                  <div className="h-px bg-white/[0.08]" />
                  <div>
                    <h3 className="text-xs font-mono text-slate-400 mb-3 uppercase tracking-wider flex items-center gap-2">
                      <Layers size={13} className="text-emerald-400" />
                      <span>Tech Stack</span>
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.tech_stack.map((tech: string) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-xs font-mono bg-[#06080A] text-emerald-300 border border-emerald-500/25 rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <div className="h-px bg-white/[0.08]" />

              <div>
                <h3 className="text-xs font-mono text-slate-400 mb-3 uppercase tracking-wider flex items-center gap-2">
                  <Calendar size={13} className="text-sky-400" />
                  <span>Details</span>
                </h3>
                <div className="space-y-2 text-xs font-mono">
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-400">Status</span>
                    <span className={isActive ? 'text-amber-300' : 'text-emerald-400'}>
                      {isActive ? 'Active Development' : 'Completed'}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-400">Category</span>
                    <span className="text-slate-200">{project.category || 'Project'}</span>
                  </div>
                  {project.started_at && (
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-400">Started</span>
                      <span className="text-slate-200">
                        {new Date(project.started_at).toLocaleDateString()}
                      </span>
                    </div>
                  )}
                  {project.finished_at && (
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-400">Finished</span>
                      <span className="text-slate-200">
                        {new Date(project.finished_at).toLocaleDateString()}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
