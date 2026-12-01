import React from 'react';
import type { Metadata } from 'next';
import { PUBLIC_PROJECT_STATUSES } from '@/lib/public-content';
import { supabase } from '@/lib/supabase';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Calendar, CheckCircle2, ExternalLink, Github, Layers } from 'lucide-react';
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

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailProps) {
  const { slug } = await params;
  const project = await getPublicProject(slug);

  if (!project) {
    notFound();
  }

  const isActive = project.status === 'in_progress';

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
            <section>
              <h2 className="text-lg md:text-xl font-bold text-white mb-4">Overview</h2>
              <div className="text-sm md:text-base text-slate-300 leading-relaxed space-y-6">
                <p>{project.description}</p>
                {project.content_md && (
                  <div className="editorial-surface rounded-xl p-6 text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
                    {project.content_md}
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
                      <span>Live Demo</span>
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
