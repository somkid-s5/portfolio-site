import { useMemo, useState } from 'react';
import { Project } from '@/types/project';

const getNormalizedCategory = (project: Project) => (project.category || 'Other').trim();

export function useProjectFilter(initialProjects: Project[]) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTech, setSelectedTech] = useState<string | null>(null);

  const categories = useMemo(() => {
    const cats = new Set<string>();
    initialProjects.forEach((p) => {
      cats.add(getNormalizedCategory(p));
    });
    return Array.from(cats);
  }, [initialProjects]);

  const allTech = useMemo(() => {
    const tech = new Set<string>();
    initialProjects.forEach((p) => {
      (p.tech_stack || []).forEach((t) => tech.add(t));
    });
    return Array.from(tech).sort();
  }, [initialProjects]);

  const filteredProjects = useMemo(() => {
    return initialProjects.filter((project) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        (project.title || '').toLowerCase().includes(q) ||
        (project.description || '').toLowerCase().includes(q) ||
        (project.tech_stack || []).some((t) => t.toLowerCase().includes(q));

      const matchesCategory = selectedCategory
        ? getNormalizedCategory(project) === selectedCategory
        : true;
      const matchesTech = selectedTech ? (project.tech_stack || []).includes(selectedTech) : true;

      return matchesSearch && matchesCategory && matchesTech;
    });
  }, [initialProjects, searchQuery, selectedCategory, selectedTech]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory(null);
    setSelectedTech(null);
  };

  return {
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
  };
}
