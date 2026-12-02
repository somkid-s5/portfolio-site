import React from 'react';
import { Award, BookOpen, Github, Linkedin } from 'lucide-react';
import { profile } from '@/lib/profileData';

const Footer = () => {
  return (
    <footer className="py-10 border-t border-white/[0.08] bg-[#06080A] text-slate-400 text-xs font-mono pb-24 lg:pb-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-center sm:text-left">
          &copy; 2026 {profile.name} &middot; smart-th.com &middot; {profile.location}
        </p>

        <div className="flex items-center gap-5">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Github size={14} />
            <span>GitHub</span>
          </a>
          {profile.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Linkedin size={14} />
              <span>LinkedIn</span>
            </a>
          )}
          <a
            href={profile.credly}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Award size={14} />
            <span>Credly</span>
          </a>
          <a
            href={profile.docs}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <BookOpen size={14} />
            <span>Docs</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
