'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function MalroneFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className='bg-[#02072c] text-[#aab5c8]'>
      <div className='malrone-section grid grid-cols-[1.5fr_1fr_1fr_0.55fr] gap-[70px] py-20 max-lg:grid-cols-2 max-lg:gap-[50px_30px] max-md:grid-cols-1'>
        {/* Brand */}
        <div>
          <div className='relative w-[240px] h-[60px]'>
            <Image
              src='/images/logo-white.svg'
              alt='Malrone Consolidated Limited'
              fill
              className='object-contain object-left'
            />
          </div>
          <p className='mt-[22px] text-white text-[13px]'>
            Innovate more. Achieve more.
          </p>
        </div>

        {/* Head Office */}
        <div>
          <h3 className='mb-5 text-white text-[10px] font-medium tracking-[0.14em] uppercase'>
            Head office
          </h3>
          <address className='text-[#9ba8bc] text-[11px] leading-[1.9] not-italic'>
            #202, G.U. Ake Road,
            <br />
            Eligbolo, Eliozu, Port Harcourt,
            <br />
            Rivers State, Nigeria
          </address>
        </div>

        {/* Lagos Office */}
        <div>
          <h3 className='mb-5 text-white text-[10px] font-medium tracking-[0.14em] uppercase'>
            Lagos
          </h3>
          <address className='text-[#9ba8bc] text-[11px] leading-[1.9] not-italic'>
            #8B, Ogbunike Street,
            <br />
            Lekki Phase 1, Lagos
          </address>
          <a
            href='mailto:info@malrone.com.ng'
            className='block mt-2 text-[#9ba8bc] text-[11px] hover:text-[#00a6d6] transition-colors'
          >
            info@malrone.com.ng
          </a>
        </div>

        {/* Navigate */}
        <div>
          <h3 className='mb-5 text-white text-[10px] font-medium tracking-[0.14em] uppercase'>
            Navigate
          </h3>
          <nav className='flex flex-col items-start gap-2'>
            <Link
              href='/about'
              className='text-[#9ba8bc] text-[11px] leading-[1.9] hover:text-[#00a6d6] transition-colors'
            >
              About us
            </Link>
            <Link
              href='/services'
              className='text-[#9ba8bc] text-[11px] leading-[1.9] hover:text-[#00a6d6] transition-colors'
            >
              Services
            </Link>
            <Link
              href='/blog'
              className='text-[#9ba8bc] text-[11px] leading-[1.9] hover:text-[#00a6d6] transition-colors'
            >
              Blog
            </Link>
            <Link
              href='/contact'
              className='text-[#9ba8bc] text-[11px] leading-[1.9] hover:text-[#00a6d6] transition-colors'
            >
              Contact
            </Link>
          </nav>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className='malrone-section flex items-center justify-between py-[25px] border-t border-[#ffffff17] text-[#6e7a90] text-[9px] tracking-[0.08em] uppercase max-md:flex-col max-md:items-start max-md:gap-3'>
        <span>© {currentYear} Malrone Consolidated Limited</span>
        <span>Engineering progress across Sub-Saharan Africa</span>
      </div>
    </footer>
  );
}
