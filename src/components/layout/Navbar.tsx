'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Shield, Sparkles, Menu, X, Terminal, Cpu } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Platform', href: '/#features' },
    { label: 'Technology', href: '/#technology' },
    { label: 'Analyze', href: '/analyze' },
    { label: 'Dashboard', href: '/dashboard' },
    { label: 'History', href: '/history' },
    { label: 'API', href: '/api' },
    { label: 'Pricing', href: '/pricing' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo with Custom Geometric Pixel/Shield Symbol */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative w-8 h-8 rounded-lg bg-background-elevated border border-accent/40 flex items-center justify-center overflow-hidden group-hover:border-accent transition-colors shadow-sm shadow-accent/20">
            {/* Geometric pixel shield grid */}
            <div className="absolute inset-0 bg-forensic-grid opacity-30" />
            <div className="relative z-10 flex flex-col items-center justify-center">
              <Shield className="w-4 h-4 text-accent group-hover:text-accent-secondary transition-colors" />
              <div className="flex gap-0.5 mt-0.5">
                <span className="w-1 h-1 bg-accent rounded-full animate-ping" />
                <span className="w-1 h-1 bg-accent-secondary rounded-full" />
                <span className="w-1 h-1 bg-highlight rounded-full" />
              </div>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-bold tracking-tight text-base text-foreground flex items-center gap-1.5">
              TRUTHPIX<span className="text-accent text-xs font-mono font-normal px-1 py-0.2 rounded bg-accent/15 border border-accent/30">AI</span>
            </span>
          </div>
        </Link>

        {/* Center Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-foreground',
                  isActive ? 'text-accent-highlight' : 'text-foreground-secondary'
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/about">
            <Button variant="ghost" size="sm">
              About
            </Button>
          </Link>
          <Link href="/settings">
            <Button variant="outline" size="sm" className="hidden lg:inline-flex">
              Settings
            </Button>
          </Link>
          <Link href="/analyze">
            <Button variant="primary" size="sm" className="gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Analyze Image
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="flex md:hidden items-center gap-2">
          <Link href="/analyze">
            <Button variant="primary" size="sm" className="text-xs px-2.5 py-1">
              Analyze
            </Button>
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-foreground-secondary hover:text-foreground hover:bg-background-elevated focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-border bg-background-secondary px-4 pt-3 pb-6 space-y-3">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-md text-sm font-medium text-foreground-secondary hover:text-foreground hover:bg-background-elevated"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="pt-3 border-t border-border flex flex-col gap-2">
            <Link href="/about" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="outline" size="sm" className="w-full">
                About TRUTHPIX AI
              </Button>
            </Link>
            <Link href="/settings" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="secondary" size="sm" className="w-full">
                Account Settings
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
