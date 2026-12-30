'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  onContactClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onContactClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Le studio', href: '#studio' },
    { label: 'Notre approche', href: '#methodologie' },
    { label: 'Nos expertises', href: '#expertises' },
    { label: 'Nos produits', href: '#produits' },
    { label: 'Journal', href: '#journal' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 bg-white/95 backdrop-blur-md ${
        isScrolled
          ? 'border-b border-[#EAEAEA] py-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.02)]'
          : 'border-b border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Left: DYAD Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-neutral-950 tracking-tight"
        >
          <span className="font-semibold text-lg tracking-[0.2em] font-sans">
            DYAD
          </span>
          <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-[#B6A18A] transition-transform group-hover:scale-125" />
          <span className="hidden lg:inline-block text-[11px] font-mono tracking-widest text-[#777777] uppercase pl-1">
            Studio
          </span>
        </Link>

        {/* Center: Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-[13px] font-normal text-neutral-600">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 transition-colors hover:text-neutral-950 tracking-normal group"
            >
              <span>{item.label}</span>
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#171717] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Right: Primary CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#contact"
            onClick={onContactClick}
            className="inline-flex items-center gap-2 px-5 py-2 text-xs font-medium tracking-wide text-white bg-[#171717] rounded-full border border-neutral-900 transition-all duration-300 hover:bg-neutral-800 hover:shadow-sm active:scale-98"
          >
            <span>Contact</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-neutral-300" />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-neutral-900 hover:text-neutral-600 transition-colors"
          aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#EAEAEA] bg-white px-6 py-6 animate-fade-in shadow-xl">
          <nav className="flex flex-col gap-4 text-sm font-medium text-neutral-800">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-neutral-100 flex items-center justify-between text-neutral-700 hover:text-neutral-950"
              >
                <span>{item.label}</span>
                <span className="text-xs text-neutral-400">→</span>
              </a>
            ))}
            <div className="pt-3">
              <a
                href="#contact"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onContactClick) onContactClick();
                }}
                className="w-full py-3 text-center text-xs font-medium tracking-wide text-white bg-[#171717] rounded-full flex items-center justify-center gap-2"
              >
                <span>Nous contacter</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
