'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Download, ExternalLink } from 'lucide-react';
import { navLinks, siteConfig } from '@/lib/siteConfig';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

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

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-[100] transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-[#06080A]/85 backdrop-blur-xl border-b border-white/[0.08]'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center gap-6">
        <Link
          href="/#home"
          className="text-xl font-bold tracking-tight flex items-center text-white hover:opacity-90 transition-opacity"
        >
          <img src="/slogotext.png" alt="Smart logo" className="h-7 w-auto -mr-1.5" />
          <span>MART</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {navLinks.map((item) => {
            const isHashLink = item.href.startsWith('/#');
            const sectionId = isHashLink ? item.href.substring(2) : item.href.substring(1);
            const isActive = isHashLink ? activeSection === sectionId : false;

            return (
              <Link
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className={`text-xs font-mono tracking-wider uppercase transition-colors duration-200 inline-flex items-center gap-1.5 ${
                  isActive ? 'text-emerald-400' : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {item.external && <ExternalLink size={11} className="opacity-70" />}
              </Link>
            );
          })}
        </nav>

        <a
          href={siteConfig.resumePath}
          download="Somkid_Sodsai_Resume.pdf"
          className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-emerald-500/35 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500 hover:text-[#06080A] text-xs font-mono font-semibold tracking-wide transition-all duration-200"
        >
          <Download size={14} />
          <span>Resume PDF</span>
        </a>
      </div>
    </header>
  );
};

export default Navbar;
