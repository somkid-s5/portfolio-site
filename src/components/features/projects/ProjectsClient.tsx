'use client';

import React from 'react';
import { Search, Filter, X } from 'lucide-react';
import { Project } from '@/types/project';
import ProjectCard from '@/components/features/projects/ProjectCard';
import Footer from '@/components/Footer';
import { useProjectFilter } from '@/hooks/useProjectFilter';

interface ProjectsClientProps {
  initialProjects: Project[];
}

const ProjectsClient = ({ initialProjects }: ProjectsClientProps) => {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedTech,
    setSelectedTech,
    categories,
    allTech,
    filteredProjects,
    clearFilters,
  } = useProjectFilter(initialProjects);

  return (
    <div className="min-h-screen bg-[#06080A] text-white selection:bg-emerald-500 selection:text-black font-sans">
      <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
        <div className="mb-12">
          <h1 className="text-2xl md:text-7xl font-bold tracking-tighter mb-6 text-white">
            ALL <span className="text-gray-600">PROJECTS</span>
          </h1>
          <p className="text-gray-400 max-w-2xl  text-xs md:text-lg">
            Explore my complete portfolio of web applications, infrastructure automation, and
            security tools.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-12 space-y-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                size={20}
              />
              <input
                id="projects-search"
                name="projectsSearch"
                aria-label="Search projects"
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors"
              />
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`px-4 py-2 rounded-lg  text-[10px] md:text-sm font-medium whitespace-nowrap transition-colors border ${!selectedCategory ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/50' : 'bg-[#0a0a0a] text-gray-400 border-white/10 hover:border-white/30'}`}
              >
                All Categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat === selectedCategory ? null : cat)}
                  className={`px-4 py-2 rounded-lg text-[10px] md:text-sm font-medium whitespace-nowrap transition-colors border ${selectedCategory === cat ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/50' : 'bg-[#0a0a0a] text-gray-400 border-white/10 hover:border-white/30'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Tech Stack Filter */}
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-[10px] md:text-sm text-gray-500 flex items-center gap-2">
              <Filter size={14} /> Tech Stack:
            </span>
            {allTech.map((tech) => (
              <button
                key={tech}
                onClick={() => setSelectedTech(tech === selectedTech ? null : tech)}
                className={`px-3 py-1 rounded-full text-xs font-mono transition-colors border ${selectedTech === tech ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50' : 'bg-[#0a0a0a] text-gray-500 border-white/5 hover:border-white/20'}`}
              >
                {tech}
              </button>
            ))}
            {(selectedCategory || selectedTech || searchQuery) && (
              <button
                onClick={clearFilters}
                className="px-3 py-1 rounded-full text-xs font-mono text-red-400 hover:text-red-300 flex items-center gap-1 ml-auto"
              >
                <X size={12} /> Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border border-dashed border-gray-800 rounded-xl">
            <p className="text-gray-500 text-lg">No projects found matching your criteria.</p>
            <button onClick={clearFilters} className="mt-4 text-emerald-500 hover:underline">
              Clear all filters
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default ProjectsClient;
