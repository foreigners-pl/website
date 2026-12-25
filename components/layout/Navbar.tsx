'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { theme } from '@/lib/theme';
import { Button } from '@/components/ui/buttons';
import { useMobileMenu, useScrollPosition } from '@/hooks';
import { navContent } from '@/lib/content';
import Logo from '@/components/ui/Logo';
import ChristmasAccent from '@/components/ui/ChristmasAccent';

const CONTACT_URL = "/contact";
const PREFETCH_HREFS = ['/contact', '/companies', '/faq', '/blog', '/services/immigration', '/services/driving', '/services/language', '/services/business', '/services/studies', '/documents'];

export default function Navbar() {
  const { isOpen, toggle, close } = useMobileMenu();
  const { isScrolled } = useScrollPosition();
  const router = useRouter();
  const pathname = usePathname();
  const [isClosing, setIsClosing] = React.useState(false);

  const toggleRef = React.useRef<HTMLButtonElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const drawerId = React.useId();

  const handleClose = React.useCallback(() => {
    if (isClosing) return;
    setIsClosing(true);
    setTimeout(() => {
      close();
      setIsClosing(false);
    }, 300); // Match animation duration
  }, [close, isClosing]);

  React.useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus();
    return () => toggleRef.current?.focus();
  }, [isOpen]);

  React.useEffect(() => {
    for (const href of PREFETCH_HREFS) router.prefetch(href);
  }, [router]);

  const handleDrawerKeys = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      handleClose();
    } else if (event.key === 'Tab') {
      const controls = Array.from(panelRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]') ?? []);
      const first = controls[0];
      const last = controls.at(-1);
      if (event.shiftKey && document.activeElement === first && last) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last && first) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, fromMenu = false) => {
    if (fromMenu) handleClose();
    if (!href.startsWith('/#')) return;
    if (pathname === '/') {
      e.preventDefault();
      const sectionId = href.substring(2);
      const element = document.getElementById(sectionId);
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      element?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      window.history.replaceState(null, '', href);
    }
  };

  return (
    <>
      <nav aria-label="Main navigation" className={`sticky top-0 z-[100] transition-[background-color,border-color] duration-150 motion-reduce:transition-none ${isScrolled ? 'border-b border-[#E2E8F0] bg-white/95' : 'border-b border-transparent bg-[#f7f7f7]/95'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div>
              <Link href="/" className="relative inline-flex h-8 w-[147px] shrink-0 items-center sm:h-9 sm:w-[165px] md:h-10 md:w-[184px]">
                <Logo className="h-8 w-[147px] sm:h-9 sm:w-[165px] md:h-10 md:w-[184px] hover:opacity-80 transition-opacity" />
                <ChristmasAccent variant="logo" />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-3 lg:space-x-8">
              {navContent.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`text-gray-700 hover:text-primary px-3 py-2 ${theme.fontSize.sm} ${theme.fontWeight.medium} ${theme.transition.default} ${link.italic ? 'italic' : ''}`}
                >
                  {link.italic ? link.label.replace(/_/g, '') : link.label}
                </Link>
              ))}
            </div>

            {/* Contact Us Button - Desktop */}
            <div className="hidden md:flex">
              <Button href={CONTACT_URL} variant="navy" size="md" className="whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy">
                {navContent.contactButton}
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center gap-2">
              <Button href={CONTACT_URL} variant="navy" size="sm" className="whitespace-nowrap min-h-11 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy">
                {navContent.contactButton}
              </Button>
              <button
                ref={toggleRef}
                type="button"
                onClick={isOpen ? handleClose : toggle}
                className={`text-gray-700 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy p-2`}
                aria-label="Toggle menu"
                aria-expanded={isOpen}
                aria-controls={isOpen ? drawerId : undefined}
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile menu - Full screen overlay (outside nav for proper z-index stacking) */}
      {(isOpen || isClosing) && (
        <>
          {/* Backdrop */}
          <div 
            className={`fixed inset-0 bg-black/50 z-[200] md:hidden motion-reduce:animate-none ${isClosing ? 'animate-fadeOut' : 'animate-fadeIn'}`}
            onClick={handleClose}
          />
          
          {/* Menu Panel */}
          <div id={drawerId} ref={panelRef} role="dialog" aria-modal="true" aria-label="Menu" onKeyDown={handleDrawerKeys} className={`fixed top-0 bottom-0 right-0 w-80 max-w-full bg-[#f7f7f7] z-[201] md:hidden flex flex-col h-screen shadow-2xl motion-reduce:animate-none ${isClosing ? 'animate-slideOutRight' : 'animate-slideInRight'}`}>
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900">Menu</h2>
              <button
                ref={closeRef}
                type="button"
                aria-label="Close menu"
                onClick={handleClose}
                className="p-2 -mr-2 text-gray-600 hover:text-gray-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Navigation Links */}
            <div className="flex-1 overflow-y-auto py-8">
              <nav aria-label="Mobile navigation" className="space-y-1 px-4">
                {navContent.mobileLinks.map((link, index) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    prefetch
                    onClick={(e) => handleNavClick(e, link.href, true)}
                    className={`block px-5 py-4 text-lg font-medium text-gray-700 hover:bg-red-50 hover:text-primary rounded-xl transition-all duration-200 hover:translate-x-1 ${link.italic ? 'italic' : ''}`}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {link.italic ? link.label.replace(/_/g, '') : link.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Contact Us Button */}
            <div className="p-6 border-t border-gray-100 bg-gray-50">
              <Link
                href={CONTACT_URL}
                onClick={handleClose}
                className="flex items-center justify-center gap-3 w-full px-6 py-4 bg-navy text-white rounded-xl font-semibold hover:bg-navy-hover transition-all duration-200 hover:shadow-lg active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                {navContent.contactButton}
              </Link>
            </div>
          </div>
        </>
      )}
    </>
  );
}


