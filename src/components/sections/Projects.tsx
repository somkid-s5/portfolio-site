import React from 'react';
import Link from 'next/link';
import { ArrowRight, Layers } from 'lucide-react';
import { Project } from '@/types/project';
import { sortProjectsForShowcase } from '@/lib/profileData';
import ProjectCard from '@/components/features/projects/ProjectCard';

interface ProjectsProps {
  projects: Project[];
}

const Projects = ({ projects }: ProjectsProps) => {
  const orderedProjects = sortProjectsForShowcase(projects);
  const displayedProjects = orderedProjects.slice(0, 4);

  return (
    <section id="projects" className="py-24 md:py-28 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-400 mb-3">
              <Layers size={14} />
              <span>Selected Systems &amp; Tooling</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight text-white">
              Flagship Projects
            </h2>
            <p className="mt-3 text-slate-400 text-sm md:text-base leading-relaxed">
              Operational utilities, VMware-connected asset registries, cloud architecture labs, and documentation platforms.
            </p>
          </div>

          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 bg-white/[0.03] hover:border-emerald-500/40 hover:text-emerald-300 text-slate-200 font-mono text-xs transition-colors self-start md:self-auto"
          >
            <span>View all {projects.length} projects</span>
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayedProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
