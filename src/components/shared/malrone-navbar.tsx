'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavLink {
  label: string;
  href: string;
}

const navLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function MalroneNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname?.startsWith(href);
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-[padding] duration-300',
        scrolled
          ? 'px-4 pt-2 md:px-8 md:pt-2 lg:px-20'
          : 'px-3 pt-2 md:px-4 md:pt-2'
      )}
    >
      <div
        className={cn(
          'bg-white transition-all duration-300',
          scrolled ? 'rounded-full' : 'rounded-2xl'
        )}
      >
        <div
          className={cn(
            'flex items-center justify-between gap-5 px-4 md:px-6 transition-all duration-300',
            scrolled ? 'h-14 md:h-16' : 'h-[64px] md:h-[72px]'
          )}
        >
          {/* Logo */}
          <Link href='/' className='flex items-center' onClick={closeMenu}>
            <div className='relative h-8 w-[180px] md:w-[220px]'>
              <Image
                src='/images/logo.svg'
                alt='Malrone Consolidated Limited'
                fill
                className='object-contain object-left'
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className='hidden lg:flex items-center gap-1' aria-label='Main navigation'>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'nav-link relative px-4 py-2 text-sm font-medium transition-colors',
                  isActive(link.href)
                    ? 'text-[#03106d]'
                    : 'text-gray-700 hover:text-[#03106d]'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Button + Mobile Menu Toggle */}
          <div className='flex items-center gap-3'>
            <a
              href='https://wa.me/2347033578650?text=Hello%20Malrone,%20I%20would%20like%20to%20discuss%20a%20project'
              target='_blank'
              rel='noopener noreferrer'
              className={cn(
                'hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full',
                'bg-[#03106d] text-white text-sm font-medium',
                'hover:bg-[#1645a3] transition-all duration-200',
                'hover:-translate-y-0.5'
              )}
            >
              Start a conversation
              <ArrowRight className='h-4 w-4' />
            </a>

            {/* Mobile Menu Button */}
            <button
              type='button'
              className='lg:hidden p-2 rounded-full hover:bg-black/5 transition-colors'
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <X className='h-6 w-6 text-gray-900' />
              ) : (
                <Menu className='h-6 w-6 text-gray-900' />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className='lg:hidden border-t border-black/[0.06] p-4'>
            <nav className='flex flex-col gap-1'>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={cn(
                    'px-4 py-3 rounded-xl text-sm font-medium transition-colors',
                    isActive(link.href)
                      ? 'bg-[#03106d]/10 text-[#03106d]'
                      : 'text-gray-700 hover:bg-black/5 hover:text-[#03106d]'
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href='https://wa.me/2347033578650?text=Hello%20Malrone,%20I%20would%20like%20to%20discuss%20a%20project'
                target='_blank'
                rel='noopener noreferrer'
                onClick={closeMenu}
                className={cn(
                  'mt-3 flex items-center justify-center gap-2 px-5 py-3 rounded-full',
                  'bg-[#03106d] text-white text-sm font-medium',
                  'hover:bg-[#1645a3] transition-colors'
                )}
              >
                Start a conversation
                <ArrowRight className='h-4 w-4' />
              </a>
            </nav>
          </div>
        )}
      </div>

      <style jsx>{`
        .nav-link::after {
          content: '';
          position: absolute;
          left: 50%;
          bottom: 2px;
          height: 2px;
          width: 0;
          background: #03106d;
          transition: width 0.2s ease, left 0.2s ease;
        }
        
        .nav-link:hover::after,
        .nav-link.active::after {
          width: 100%;
          left: 0;
        }
      `}</style>
    </header>
  );
}
