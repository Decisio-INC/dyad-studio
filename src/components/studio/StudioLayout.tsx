'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Layers,
  PlusCircle,
  Image as ImageIcon,
  Settings as SettingsIcon,
  ExternalLink,
  LogOut,
  Menu,
  X,
  ShieldCheck,
} from 'lucide-react';

interface StudioLayoutProps {
  children: React.ReactNode;
  userEmail?: string;
}

export const StudioLayout: React.FC<StudioLayoutProps> = ({
  children,
  userEmail = 'admin@dyad.studio',
}) => {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const navItems = [
    { label: 'Tableau de bord', href: '/studio', icon: LayoutDashboard },
    { label: 'Tous les produits', href: '/studio/products', icon: Layers },
    { label: 'Ajouter un produit', href: '/studio/products/new', icon: PlusCircle },
    { label: 'Médiathèque', href: '/studio/media', icon: ImageIcon },
    { label: 'Paramètres', href: '/studio/settings', icon: SettingsIcon },
  ];

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch('/api/studio/auth/logout', { method: 'POST' });
      router.push('/studio/login');
      router.refresh();
    } catch {
      router.push('/studio/login');
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#171717] flex font-sans antialiased">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col justify-between w-64 border-r border-[#EAEAEA] bg-white p-6 sticky top-0 h-screen select-none shrink-0">
        <div className="space-y-8">
          {/* Logo & Studio Tag */}
          <div>
            <Link href="/studio" className="flex items-center gap-2.5">
              <span className="font-semibold text-lg tracking-[0.2em] font-sans text-neutral-950">
                DYAD
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#B6A18A]" />
              <span className="text-[11px] font-mono tracking-widest text-[#777777] uppercase">
                Studio
              </span>
            </Link>
            <p className="text-[10px] font-mono tracking-wider text-neutral-400 mt-1 uppercase">
              Venture Studio OS
            </p>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block px-3 mb-2">
              Menu Studio
            </span>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === '/studio'
                  ? pathname === '/studio'
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-[#171717] text-white shadow-xs'
                      : 'text-neutral-600 hover:text-neutral-950 hover:bg-[#F7F7F7]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-neutral-500'}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="pt-6 border-t border-[#EAEAEA] space-y-4">
          <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA]/80">
            <ShieldCheck className="w-4 h-4 text-[#B6A18A] shrink-0" />
            <div className="overflow-hidden">
              <span className="text-[10px] font-mono uppercase text-neutral-400 block tracking-wider">
                ADMIN CONNECTÉ
              </span>
              <p className="text-xs font-medium text-neutral-800 truncate" title={userEmail}>
                {userEmail}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between px-1 text-xs">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 text-neutral-500 hover:text-neutral-950 transition-colors"
            >
              <span>Site public</span>
              <ExternalLink className="w-3 h-3" />
            </Link>

            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="inline-flex items-center gap-1 text-neutral-400 hover:text-red-600 transition-colors cursor-pointer"
            >
              <LogOut className="w-3 h-3" />
              <span>Quitter</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top Header Bar */}
        <header className="h-16 border-b border-[#EAEAEA] bg-white/80 backdrop-blur-md px-6 sm:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 text-neutral-700 hover:text-neutral-950"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <span className="text-xs font-mono tracking-widest text-[#B6A18A] uppercase font-semibold">
              DYAD PORTFOLIO CMS
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#EAEAEA] text-xs font-medium text-neutral-700 hover:border-neutral-900 transition-colors"
            >
              <span>Voir le front-office</span>
              <ExternalLink className="w-3 h-3" />
            </Link>

            <Link
              href="/studio/products/new"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#171717] text-white rounded-full text-xs font-medium tracking-wide shadow-xs hover:bg-neutral-800 transition-all active:scale-98"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Nouveau produit</span>
            </Link>
          </div>
        </header>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-[#EAEAEA] bg-white p-4 space-y-2 animate-fade-in">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium text-neutral-700 hover:bg-[#F7F7F7]"
                >
                  <Icon className="w-4 h-4 text-neutral-500" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <div className="pt-2 border-t border-neutral-100 flex items-center justify-between text-xs px-2">
              <span className="text-neutral-400 font-mono text-[11px] truncate">{userEmail}</span>
              <button
                onClick={handleLogout}
                className="text-red-600 hover:underline flex items-center gap-1"
              >
                <LogOut className="w-3 h-3" />
                <span>Déconnexion</span>
              </button>
            </div>
          </div>
        )}

        {/* Page Content */}
        <main className="flex-1 p-6 sm:p-10 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
