'use client';

import React from 'react';
import Hero from '@/components/sections/Hero';
import Career from '@/components/sections/Career';
import Projects from '@/components/sections/Projects';
import Skills from '@/components/sections/Skills';
import Certifications from '@/components/sections/Certifications';
import About from '@/components/sections/About';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/Footer';
import { Project } from '@/types/project';
import { Certification } from '@/types/certification';
import { Reveal } from '@/components/ui/Reveal';

interface HomeClientProps {
  initialProjects: Project[];
  initialCertifications: Certification[];
}

export default function HomeClient({ initialProjects, initialCertifications }: HomeClientProps) {
  return (
    <div className="min-h-screen text-[#F3F5F7] font-sans overflow-x-hidden relative">
      <main className="pb-20 lg:pb-0">
        <Hero />

        <Reveal width="100%" delay={0.05}>
          <Career />
        </Reveal>

        <Reveal width="100%" delay={0.05}>
          <Projects projects={initialProjects} />
        </Reveal>

        <Reveal width="100%" delay={0.05}>
          <Skills />
        </Reveal>

        <Reveal width="100%" delay={0.05}>
          <Certifications initialCertifications={initialCertifications} />
        </Reveal>

        <Reveal width="100%" delay={0.05}>
          <About />
        </Reveal>

        <Reveal width="100%" delay={0.05}>
          <Contact />
        </Reveal>
      </main>
      <Footer />
    </div>
  );
}
