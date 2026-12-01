'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { navLinks, siteConfig } from '@/lib/siteConfig';
import {
  Home,
  User,
  Layers,
  Briefcase,
  Award,
  Cpu,
  Mail,
  Menu,
  X,
  ExternalLink,
  BookOpen,
  Download,
} from 'lucide-react';

const MobileNav = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const primaryLinks = navLinks.slice(0, 4); // Home, Experience, Projects, Skills
  const secondaryLinks = navLinks.slice(4); // Certifications, Contact, Docs

  useEffect(() => {
    const handleScroll = () => {
      if (window.location.pathname === '/') {
        const sections = navLinks
          .filter((link) => link.href.startsWith('/#'))
          .map((link) => link.href.substring(2));

        const current = sections.find((section) => {
          const element = document.getElementById(section);
          if (!element) return false;
          const rect = element.getBoundingClientRect();
          return rect.top <= 240 && rect.bottom >= 140;
        });
        if (current) setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getIcon = (label: string) => {
    switch (label) {
      case 'Home':
        return <Home size={18} />;
      case 'Experience':
        return <Briefcase size={18} />;
      case 'Projects':
        return <Layers size={18} />;
      case 'Skills':
        return <Cpu size={18} />;
      case 'Certifications':
        return <Award size={18} />;
      case 'About':
        return <User size={18} />;
      case 'Contact':
        return <Mail size={18} />;
      case 'Docs':
        return <BookOpen size={18} />;
      default:
        return <Home size={18} />;
    }
  };

  return (
    <>
      <div className="fixed bottom-0 left-0 w-full z-50 lg:hidden">
        <div className="border-t border-white/10 bg-[#06080A]/92 backdrop-blur-xl pb-safe">
          <div className="flex justify-around items-center px-2 py-2">
            {primaryLinks.map((item) => {
              const isHashLink = item.href.startsWith('/#');
              const sectionId = isHashLink ? item.href.substring(2) : item.href.substring(1);
              const isActive = isHashLink ? activeSection === sectionId : false;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className={`flex flex-col items-center gap-1 p-1.5 transition-colors duration-200 ${
                    isActive ? 'text-emerald-400' : 'text-slate-400 hover:text-white'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div
                    className={`p-1.5 rounded-xl transition-colors duration-200 ${
                      isActive ? 'bg-emerald-500/15' : 'bg-transparent'
                    }`}
                  >
                    {getIcon(item.label)}
                  </div>
                  <span className="text-[10px] font-mono tracking-wide">{item.label}</span>
                </Link>
              );
            })}

            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`flex flex-col items-center gap-1 p-1.5 transition-colors duration-200 ${
                isMenuOpen ? 'text-emerald-400' : 'text-slate-400 hover:text-white'
              }`}
            >
              <div
                className={`p-1.5 rounded-xl transition-colors duration-200 ${
                  isMenuOpen ? 'bg-emerald-500/15' : 'bg-transparent'
                }`}
              >
                {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </div>
              <span className="text-[10px] font-mono tracking-wide">More</span>
            </button>
          </div>
        </div>
      </div>

      <div
        className={`fixed inset-x-0 bottom-[76px] z-40 lg:hidden transition-all duration-300 ease-in-out transform ${
          isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0 pointer-events-none'
        }`}
      >
        <div className="mx-4 mb-3 bg-[#0D1117]/95 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
          <div className="p-4 grid grid-cols-2 gap-3">
            {secondaryLinks.map((item) => {
              const isHashLink = item.href.startsWith('/#');
              const sectionId = isHashLink ? item.href.substring(2) : item.href.substring(1);
              const isActive = isHashLink ? activeSection === sectionId : false;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className={`flex items-center gap-2.5 p-3 rounded-xl border transition-colors duration-200 ${
                    isActive
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                      : 'bg-white/[0.03] border-white/[0.07] text-slate-300 hover:bg-white/[0.07] hover:text-white'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {getIcon(item.label)}
                  <span className="text-xs font-mono">{item.label}</span>
                  {item.external && <ExternalLink size={11} className="ml-auto opacity-60" />}
                </Link>
              );
            })}

            <a
              href={siteConfig.resumePath}
              download="Somkid_Sodsai_Resume.pdf"
              className="flex items-center gap-2.5 p-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              <Download size={18} />
              <span className="text-xs font-mono font-semibold">Resume PDF</span>
            </a>
          </div>
        </div>

        {isMenuOpen && (
          <div
            className="fixed inset-0 -z-10 bg-black/50 backdrop-blur-sm"
            style={{ top: 0, bottom: '76px' }}
            onClick={() => setIsMenuOpen(false)}
          />
        )}
      </div>
    </>
  );
};

export default MobileNav;
