'use client';

import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ArrowUpRight, BookOpen, Cloud, Code, ExternalLink, Github, Server } from 'lucide-react';
import { getDemoGuide } from '@/lib/demoGuides';
import { Project } from '@/types/project';

interface ProjectCardProps {
  project: Project;
}

const getCategoryMeta = (category?: string | null) => {
  const normalized = (category || 'Project').trim();
  const key = normalized.toLowerCase();

  if (key.includes('operation')) {
    return {
      label: normalized,
      icon: <Server size={13} />,
      badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
      borderHover: 'hover:border-emerald-500/45',
    };
  }
  if (key.includes('cloud') || key.includes('lab')) {
    return {
      label: normalized,
      icon: <Cloud size={13} />,
      badge: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
      borderHover: 'hover:border-sky-500/45',
    };
  }
  if (key.includes('knowledge') || key.includes('doc')) {
    return {
      label: normalized,
      icon: <BookOpen size={13} />,
      badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
      borderHover: 'hover:border-amber-500/45',
    };
  }
  return {
    label: normalized,
    icon: <Code size={13} />,
    badge: 'bg-slate-500/15 text-slate-200 border-white/15',
    borderHover: 'hover:border-emerald-500/40',
  };
};

const ProjectCard = ({ project }: ProjectCardProps) => {
  const router = useRouter();
  const categoryMeta = getCategoryMeta(project.category);
  const demoGuide = getDemoGuide(project.slug, project.demo_url);

  const goToProject = () => {
    router.push(`/projects/${project.slug}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      goToProject();
    }
  };

  return (
    <article
      role="article"
      tabIndex={0}
      onClick={goToProject}
      onKeyDown={handleKeyDown}
      className={`group relative overflow-hidden rounded-2xl bg-[#0D1117]/90 border border-white/[0.08] ${categoryMeta.borderHover} transition-all duration-300 flex flex-col justify-between p-6 sm:p-7 min-h-[270px] hover:-translate-y-0.5 hover:shadow-2xl h-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500/60`}
      aria-label={`View project ${project.title}`}
    >
      {project.cover_image_url && (
        <div className="absolute inset-0 z-0 opacity-25 group-hover:opacity-40 transition-opacity duration-500">
          <Image
            src={project.cover_image_url}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 scale-100 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-[#0D1117] via-[#0D1117]/85 to-[#0D1117]/40" />
        </div>
      )}

      <div className="relative z-10 flex items-center justify-between gap-3 mb-5">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono rounded-md border backdrop-blur-md ${categoryMeta.badge}`}
        >
          {categoryMeta.icon}
          <span>{categoryMeta.label}</span>
        </span>

        <div className="flex flex-wrap items-center justify-end gap-1.5">
          {demoGuide?.cloudDeployment && (
            <span className="inline-flex items-center gap-1 px-2 py-1 text-[10px] font-mono rounded-full bg-sky-500/15 border border-sky-500/35 text-sky-300">
              <Cloud size={11} />
              {demoGuide.cloudDeployment.cardBadge}
            </span>
          )}
          {demoGuide && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-mono rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {demoGuide.badgeLabel}
            </span>
          )}
          {project.status === 'in_progress' && (
            <span className="px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300">
              Active
            </span>
          )}
        </div>
      </div>

      <div className="relative z-10 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
            {project.title}
          </h3>
          <ArrowUpRight
            size={18}
            className="text-slate-500 group-hover:text-emerald-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1"
          />
        </div>

        <p className="mt-2.5 text-slate-300 text-xs sm:text-sm leading-relaxed line-clamp-3 flex-1">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mt-5 mb-5">
          {(project.tech_stack || []).slice(0, 4).map((tech, i) => (
            <span
              key={i}
              className="px-2 py-0.5 text-[11px] font-mono bg-[#06080A]/80 text-slate-300 border border-white/[0.08] rounded"
            >
              {tech}
            </span>
          ))}
          {(project.tech_stack || []).length > 4 && (
            <span className="px-2 py-0.5 text-[11px] font-mono bg-[#06080A]/80 text-slate-400 border border-white/[0.08] rounded">
              +{(project.tech_stack || []).length - 4}
            </span>
          )}
        </div>

        <div className="flex items-center gap-4 pt-4 border-t border-white/[0.07] mt-auto">
          {project.github_url && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                window.open(project.github_url!, '_blank', 'noopener,noreferrer');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-white transition-colors z-20 relative cursor-pointer"
              aria-label="View GitHub Repository"
            >
              <Github size={15} />
              <span>Source</span>
            </button>
          )}
          {project.demo_url && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                window.open(project.demo_url!, '_blank', 'noopener,noreferrer');
              }}
              className={
                demoGuide
                  ? 'inline-flex items-center gap-1.5 text-xs font-mono font-semibold px-2.5 py-1 rounded-md bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 hover:bg-emerald-500 hover:text-[#06080A] transition-colors z-20 relative cursor-pointer'
                  : 'inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-colors z-20 relative cursor-pointer'
              }
              aria-label="View Live Demo"
            >
              <ExternalLink size={14} />
              <span>{demoGuide ? 'Launch Demo' : 'Demo'}</span>
            </button>
          )}
          <span className="ml-auto text-[11px] font-mono text-slate-500 group-hover:text-slate-300 transition-colors">
            Details &rarr;
          </span>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
