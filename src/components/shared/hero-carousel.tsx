'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroSlide {
  image: string;
  eyebrow: { text: string; suffix: string };
  heading: string;
  headingOutline: string;
  description: string;
  cta: {
    primary: { text: string; link: string };
    secondary: { text: string; link: string };
  };
}

interface HeroCarouselProps {
  slides: HeroSlide[];
  autoPlay?: boolean;
  interval?: number;
}

export default function HeroCarousel({ slides, autoPlay = true, interval = 5000 }: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!autoPlay) return;
    
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, interval);

    return () => clearInterval(timer);
  }, [autoPlay, interval, slides.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const currentSlide = slides[currentIndex];

  const ArrowIcon = ({ className }: { className?: string }) => (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );

  return (
    <section className="relative min-h-[min(880px,calc(100vh-84px))] overflow-hidden bg-[#020b3e] text-white rounded-b-[3rem]" id="top">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          <Image
            className="w-full h-full object-cover object-center"
            src={currentSlide.image}
            alt="Malrone industrial facility"
            fill
            priority
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-r from-[#010a3afa] via-[#03106de0] to-[#03106d38]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#020a36b8] to-transparent" />
      
      <div className="absolute inset-0 z-[2] opacity-12 bg-[linear-gradient(#ffffff29_1px,transparent_1px),linear-gradient(90deg,#ffffff29_1px,transparent_1px)] bg-[length:84px_84px] [mask-image:linear-gradient(90deg,#000,transparent_65%)]" aria-hidden="true" />
      
      <AnimatePresence mode="wait">
        <motion.div
          key={`content-${currentIndex}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.6 }}
          className="relative z-[3] malrone-section py-[128px] pb-[144px]"
        >
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-[14px] text-[#d6e5f1] text-[11px] font-semibold tracking-[0.17em] uppercase leading-[1.5]"
          >
            <span className="w-[30px] h-[2px] bg-[#00a6d6]" />
            {currentSlide.eyebrow.text}
            <span className="w-[3px] h-[3px] rounded-full bg-[#00a6d6]" />
            {currentSlide.eyebrow.suffix}
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-[900px] mt-7 text-[clamp(60px,7.5vw,114px)] font-semibold tracking-[-0.055em] leading-[0.96]"
          >
            {currentSlide.heading}
            <br />
            <span className="text-transparent" style={{ WebkitTextStroke: '1.5px #ffffffc7' }}>
              {currentSlide.headingOutline}
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="max-w-[640px] mt-[38px] text-[#d2d9e6] text-[18px] leading-[1.75]"
          >
            {currentSlide.description}
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-7 mt-[46px] flex-wrap"
          >
            <Link
              href={currentSlide.cta.primary.link}
              className="inline-flex min-h-[58px] items-center justify-center gap-7 px-7 text-[13px] font-medium bg-[#00a6d6] text-[#00104b] hover:bg-[#35c4eb] transition-all hover:-translate-y-0.5 rounded-full"
            >
              {currentSlide.cta.primary.text} <ArrowIcon className="size-5" />
            </Link>
            <Link
              href={currentSlide.cta.secondary.link}
              className="inline-flex items-center gap-[9px] pb-[5px] border-b border-[#ffffff8c] text-white text-[13px] font-medium hover:border-[#00a6d6] transition-colors"
            >
              {currentSlide.cta.secondary.text}
            </Link>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      {slides.length > 1 && (
        <>
          <button
            onClick={goToPrevious}
            className="absolute left-6 top-1/2 -translate-y-1/2 z-[4] w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all max-md:hidden"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-6 top-1/2 -translate-y-1/2 z-[4] w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all max-md:hidden"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      {/* Slide Indicators */}
      {slides.length > 1 && (
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-[4] flex items-center gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentIndex
                  ? 'w-10 bg-[#00a6d6]'
                  : 'w-2 bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Wave Divider Component Import */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg
          className="relative block w-[calc(100%+1.3px)] h-[70px] md:h-[90px] lg:h-[110px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    </section>
  );
}
