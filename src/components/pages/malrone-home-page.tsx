'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import useSWR from 'swr';
import { contentAPI } from '@/services/content.api';
import { blogAPI } from '@/services/blog.api';
import { Menu, X, ArrowRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import CountingNumber from '@/components/shared/counting-number';

type IconName =
  | "arrow"
  | "building"
  | "check"
  | "crane"
  | "fabrication"
  | "marine"
  | "menu"
  | "plant"
  | "scaffold"
  | "spark"
  | "tools"
  | "x";

function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    building: <path d="M4 21V9l8-5 8 5v12M9 21v-6h6v6M8 10h.01M12 10h.01M16 10h.01" />,
    check: <path d="m5 12 4 4L19 6" />,
    crane: <path d="M4 21h16M7 21V4h10M7 8h11l2 3M13 4l4 4M17 8v8M15 16h4" />,
    fabrication: <path d="m14.7 6.3 3-3 3 3-3 3M3 21l8.7-8.7M9 5l10 10M4 4l16 16m-17-3 4 4" />,
    marine: (
      <path d="M3 17c1.7 0 1.7 1 3.4 1s1.7-1 3.4-1 1.7 1 3.4 1 1.7-1 3.4-1 1.7 1 3.4 1M5 14h14l-2-6H7l-2 6ZM10 8V4h4v4" />
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    plant: <path d="M4 21V10l5 3V8l5 3V4h5v17M3 21h18M8 17h.01M13 17h.01M18 17h.01" />,
    scaffold: (
      <path d="M5 3v18M19 3v18M5 7h14M5 13h14M5 19h14M5 7l14 6M19 7 5 13M5 13l14 6M19 13 5 19" />
    ),
    spark: (
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
    ),
    tools: (
      <path d="M14 6.5a4 4 0 0 0-5.5 5.5L3 17.5 6.5 21l5.5-5.5A4 4 0 0 0 17.5 10L15 12.5 11.5 9 14 6.5Z" />
    ),
    x: <path d="m6 6 12 12M18 6 6 18" />,
  };

  return (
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
      {paths[name]}
    </svg>
  );
}

// Hero Slider Component
function HeroSlider({ content }: { content: any }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      image: "/images/hero-slide-1.webp",
      eyebrow: content.hero.eyebrow.text,
      suffix: content.hero.eyebrow.suffix,
      heading: content.hero.heading,
      headingOutline: content.hero.headingOutline,
      description: content.hero.description,
    },
    {
      image: "/images/hero-slide-2.webp",
      eyebrow: "Engineering excellence",
      suffix: "Since 1997",
      heading: "Build with",
      headingOutline: "precision.",
      description: "Delivering complex engineering projects across Sub-Saharan Africa with strict quality controls and safety-first execution.",
    },
    {
      image: "/images/hero-slide-3.webp",
      eyebrow: "One accountable partner",
      suffix: "EPC + Leasing",
      heading: "Integrated",
      headingOutline: "solutions.",
      description: "From civil works to fabrication, marine logistics to heavy equipment — all under one roof, one contract, one team.",
    },
  ];

  const totalSlides = slides.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);
    return () => clearInterval(timer);
  }, [totalSlides]);

  const goToSlide = (index: number) => setCurrentSlide(index);
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % totalSlides);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);

  return (
    <div className="relative min-h-[640px] overflow-hidden rounded-[28px] bg-[#020b3e] text-white md:rounded-[36px] lg:h-[min(770px,calc(100vh-116px))] lg:min-h-[600px] 2xl:h-[min(830px,calc(100vh-110px))]" id="top">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === currentSlide ? 'opacity-100 z-[1]' : 'opacity-0 z-0'
          }`}
        >
          <Image
            className="absolute inset-0 w-full h-full object-cover object-center"
            src={slide.image}
            alt={`Slide ${index + 1}`}
            fill
            priority={index === 0}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#010a3ad9] via-[#03106d99] to-[#03106d1a]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020a3680] to-transparent" />
        </div>
      ))}

      <div className="absolute inset-0 z-[2] opacity-12 bg-[linear-gradient(#ffffff29_1px,transparent_1px),linear-gradient(90deg,#ffffff29_1px,transparent_1px)] bg-[length:84px_84px] [mask-image:linear-gradient(90deg,#000,transparent_65%)]" aria-hidden="true" />

      {/* Content */}
      <motion.div
        key={currentSlide}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-[3] malrone-section py-[108px] pb-[124px]"
      >
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="flex items-center gap-[14px] text-[#d6e5f1] text-[11px] font-semibold tracking-[0.17em] uppercase leading-[1.5]"
        >
          <span className="w-[30px] h-[2px] bg-[#00a6d6]" />
          {slides[currentSlide].eyebrow}
          <span className="w-[3px] h-[3px] rounded-full bg-[#00a6d6]" />
          {slides[currentSlide].suffix}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="max-w-[850px] mt-7 text-[clamp(54px,7vw,104px)] font-semibold tracking-[-0.055em] leading-[0.96]"
        >
          {slides[currentSlide].heading}
          <br />
          <span className="text-transparent" style={{ WebkitTextStroke: '1.5px #ffffffc7' }}>
            {slides[currentSlide].headingOutline}
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="max-w-[610px] mt-[34px] text-[#d2d9e6] text-[17px] leading-[1.75]"
        >
          {slides[currentSlide].description}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex items-center gap-7 mt-[42px] flex-wrap"
        >
          <Link
            href={content.hero.cta.primary.link}
            className="inline-flex min-h-[56px] items-center justify-center gap-7 px-6 text-[13px] font-medium bg-[#00a6d6] text-[#00104b] hover:bg-[#35c4eb] transition-all hover:-translate-y-0.5 rounded-full"
          >
            {content.hero.cta.primary.text} <Icon name="arrow" />
          </Link>
          <Link
            href={content.hero.cta.secondary.link}
            className="inline-flex items-center gap-[9px] pb-[5px] border-b border-[#ffffff8c] text-white text-[13px] font-medium hover:border-[#00a6d6] transition-colors"
          >
            {content.hero.cta.secondary.text}
          </Link>
        </motion.div>
      </motion.div>

      {/* Slide Navigation - Simple Dots Only at Top */}
      <div className="absolute z-[4] top-6 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentSlide
                ? 'w-8 bg-white'
                : 'w-2 bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Rail */}
      <div className="absolute z-[4] right-9 bottom-[47px] flex items-center gap-[10px] text-[#ffffffa6] text-[9px] font-medium tracking-[0.16em] uppercase rotate-[-90deg] translate-x-full origin-[right_bottom] max-md:hidden">
        {content.hero.rail.map((item: string, i: number) => (
          <span key={i} className="flex items-center gap-[10px]">
            {item}
            {i < content.hero.rail.length - 1 && <i className="w-4 h-[1px] bg-[#00a6d6]" />}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function MalroneHomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  // Fetch content from API
  const { data: siteContent, isLoading } = useSWR('/content', contentAPI.getContent);
  
  // Fetch blog posts from API
  const { data: blogData } = useSWR('/blog?limit=3', () => 
    blogAPI.getBlogs({ page: 1, limit: 3 })
  );

  const blogPosts = blogData?.blogs || [];

  // Use default content if API data is not available yet
  const content = siteContent || {
    site: {
      name: "Malrone Consolidated Limited",
      email: "info@malrone.com.ng",
      phone: "+234 703 357 8650"
    },
    hero: {
      eyebrow: { text: "Indigenous engineering excellence", suffix: "Since 1997" },
      heading: "Innovate more.",
      headingOutline: "Achieve more.",
      description: "One accountable partner for engineering, construction, fabrication and marine logistics across Sub-Saharan Africa.",
      cta: {
        primary: { text: "Explore our expertise", link: "#services" },
        secondary: { text: "Discover Malrone", link: "#about" }
      },
      rail: ["Precision", "Safety", "Local value"]
    },
    metrics: [
      { value: "29", label: "Years of experience" },
      { value: "03", label: "Integrated service lines" },
      { value: "03", label: "Strategic locations" },
      { highlight: true, label: "Built for demanding environments", description: "From high-altitude works to offshore operations" }
    ],
    about: {
      sectionNumber: "01",
      sectionTitle: "About Malrone",
      eyebrow: "Engineering with accountability",
      heading: "Complex challenges.",
      headingEmphasis: "Precisely delivered.",
      leadText: "Malrone Consolidated Limited is an indigenous engineering company delivering EPC and leasing solutions across complex engineering, infrastructure development and marine logistics.",
      bodyText: "We combine advanced engineering methods, strict quality controls and a highly skilled local workforce to deliver projects safely, on time and within budget. From design to delivery, every assignment is guided by precision, accountability and lasting local value.",
      ctaText: "Why clients choose Malrone"
    },
    services: {
      sectionNumber: "02",
      sectionTitle: "Services & solutions",
      eyebrow: "One partner. Eight capabilities.",
      heading: "Built to deliver from concept to operation.",
      description: "Our capabilities work independently or as one integrated solution—reducing handoffs, improving accountability and keeping complex work moving.",
      items: [
        { icon: "building", title: "Civil & Building Construction", description: "Heavy infrastructure, structural foundations, bridges and turnkey industrial facilities." },
        { icon: "tools", title: "Mechanical & Electrical", description: "Industrial electrical grids, HVAC, power systems, instrumentation and complex piping networks." },
        { icon: "plant", title: "Water & Sewage Treatment", description: "Design, fabrication and commissioning of industrial effluent, sewage and drinking water plants." },
        { icon: "fabrication", title: "Structural Fabrication", description: "High-tolerance steel works, pressure vessels, skids, manifolds and custom oilfield components." },
        { icon: "scaffold", title: "Scaffolding Services", description: "BS/EN-compliant systems and certified erectors for high-altitude and offshore construction." },
        { icon: "marine", title: "Marine Vessels & Houseboats", description: "Houseboats, security vessels, tugs and barges built for swamp, creek and offshore operations." },
        { icon: "crane", title: "Heavy Equipment Leasing", description: "Cranes, earthmovers, piling rigs and specialist oilfield machinery maintained to global standards." }
      ],
      cta: {
        eyebrow: "Have a complex brief?",
        heading: "Let's engineer the right solution.",
        buttonText: "Talk to our team"
      }
    },
    capabilities: {
      sectionNumber: "03",
      sectionTitle: "Why Malrone",
      eyebrow: "The confidence to deliver",
      heading: "Local insight. International standards.",
      leadText: "We pair engineering depth with the capacity to build, fabricate and lease under one roof.",
      imageCaption: { highlight: "Safety first", text: "Every site. Every shift." },
      checklistItems: [
        "Integrated EPC delivery with one accountable team",
        "Strict quality controls and safety-first execution",
        "A highly skilled local workforce",
        "Marine and swamp operating capability",
        "BS/EN-compliant scaffolding and certified erectors",
        "Coverage from Port Harcourt to Lagos"
      ]
    },
    vision: {
      sectionNumber: "04",
      sectionTitle: "Our direction",
      quote: "To be the most trusted indigenous partner for complex engineering, infrastructure development and marine logistics in Sub-Saharan Africa.",
      note: { label: "Our vision", text: "Recognised for safety, precision and sustainable local value." }
    },
    values: {
      sectionNumber: "05",
      sectionTitle: "What guides us",
      eyebrow: "Our core values",
      heading: "The standard behind every decision.",
      description: "The way we work matters as much as what we deliver. These principles shape our relationships, our processes and our performance.",
      items: [
        { number: "01", name: "Transparency", text: "Open communication, accountable decisions and fair dealing with every client, partner and team." },
        { number: "02", name: "Innovation", text: "Advanced engineering methods and fresh thinking applied to complex project challenges." },
        { number: "03", name: "Technology", text: "Modern equipment and systems that improve precision, safety and delivery on every project." }
      ]
    },
    contact: {
      eyebrow: "Build with confidence",
      heading: "Your next project starts with a conversation.",
      description: "Tell us what you need to achieve. Our team will bring the engineering, assets and accountability to move it forward.",
      email: "info@malrone.com.ng",
      phone: "+234 703 357 8650"
    },
    footer: {
      tagline: "Innovate more. Achieve more.",
      locations: [
        { name: "Head office", address: "#202, G.U. Ake Road, Eligbolo, Eliozu, Port Harcourt, Rivers State, Nigeria" },
        { name: "Lagos", address: "#8B, Ogbunike Street, Lekki Phase 1, Lagos" }
      ],
      navigation: [
        { text: "About us", link: "#about" },
        { text: "Services", link: "#services" },
        { text: "Capabilities", link: "#capabilities" },
        { text: "Contact", link: "#contact" }
      ],
      copyright: `© ${new Date().getFullYear()} Malrone Consolidated Limited`,
      taglineBottom: "Engineering progress across Sub-Saharan Africa"
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#03106d] mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="font-['Lexend']">
      {/* Hero Section - With Slider */}
      <section className="px-3 pt-6 md:px-4 md:pt-6">
        <HeroSlider content={content} />
      </section>

      {/* Metrics Section - Fully Rounded */}
      <section className="relative z-[5] malrone-section mt-[-56px] grid grid-cols-[0.8fr_0.8fr_0.8fr_1.6fr] rounded-[2rem] overflow-hidden max-md:grid-cols-2 max-sm:grid-cols-1" aria-label="Company highlights">
        {content.metrics.map((metric, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`flex min-h-[144px] flex-col ${metric.highlight ? 'flex-row items-center' : 'justify-center'} p-[26px_34px] border-r border-[#d5dee9] ${
              metric.highlight ? 'bg-[#03106d] text-white border-0 max-md:col-span-2 max-sm:col-span-1' : 'bg-white'
            } ${i === 2 ? 'max-md:border-r-0' : ''} max-sm:border-r-0 max-sm:border-b`}
          >
            {metric.highlight ? (
              <>
                <span className="grid w-[46px] h-[46px] flex-[0_0_46px] place-items-center border border-[#00a6d68c] text-[#00a6d6] rounded-xl">
                  <Icon name="check" />
                </span>
                <span className="ml-5 flex flex-col text-[#c5cfdf] text-[11px] leading-[1.7]">
                  <b className="text-white text-[14px] font-medium">{metric.label}</b>
                  {metric.description}
                </span>
              </>
            ) : (
              <>
                <strong className="text-[#03106d] text-[42px] font-medium tracking-[-0.05em]">
                  <CountingNumber end={parseInt(metric.value || '0')} suffix={metric.value?.includes('+') ? '+' : ''} />
                </strong>
                <span className="mt-[5px] text-[#697488] text-[11px] tracking-[0.08em] uppercase">{metric.label}</span>
              </>
            )}
          </motion.div>
        ))}
      </section>

      {/* About Section - With Images */}
      <section className="malrone-section py-[132px] pb-[150px] max-md:py-[95px]" id="about">
        <div className="flex items-center gap-[14px] text-[#7a8495] text-[10px] font-medium tracking-[0.16em] uppercase">
          <span className="text-[#00a6d6]">{content.about.sectionNumber}</span>
          <span className="w-[66px] h-[1px] bg-[#d5dee9]" />
          {content.about.sectionTitle}
        </div>
        
        <div className="grid grid-cols-[1fr_0.82fr] gap-[120px] mt-[70px] max-lg:grid-cols-1 max-lg:gap-[46px] max-lg:mt-[50px]">
          <div>
            <p className="flex items-center gap-[14px] text-[#1645a3] text-[11px] font-semibold tracking-[0.17em] uppercase leading-[1.5]">
              <span className="w-[30px] h-[2px] bg-[#00a6d6]" />
              {content.about.eyebrow}
            </p>
            <h2 className="mt-5 text-[clamp(40px,4.3vw,66px)] font-medium tracking-[-0.05em] leading-[1.08]">
              {content.about.heading}
              <br />
              <em className="text-[#1645a3] font-medium not-italic">{content.about.headingEmphasis}</em>
            </h2>
            
            {/* About Images Grid */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="relative h-[180px] rounded-xl overflow-hidden">
                <Image src="/images/about-grid-1.webp" alt="Malrone facility" fill className="object-cover" />
              </div>
              <div className="relative h-[180px] rounded-xl overflow-hidden">
                <Image src="/images/about-grid-2.webp" alt="Malrone office" fill className="object-cover" />
              </div>
            </div>
          </div>
          
          <div>
            <p className="text-[#263249] text-[18px] leading-[1.8]">{content.about.leadText}</p>
            <p className="mt-6 text-[#6b7586] text-[14px] leading-[1.85]">{content.about.bodyText}</p>
            <Link
              href="#capabilities"
              className="inline-flex items-center gap-[9px] mt-[34px] px-7 py-4 border-2 border-[#03106d] text-[#03106d] text-[13px] font-medium rounded-full hover:bg-[#03106d] hover:text-white transition-colors"
            >
              {content.about.ctaText} <Icon name="arrow" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative overflow-hidden py-[112px] bg-[#03106d] text-white max-md:py-[90px]" id="services">
        <div className="absolute top-[-240px] right-[-180px] w-[560px] h-[560px] border border-[#00a6d638] rotate-45" />
        
        <div className="relative malrone-section">
          <div className="flex items-center gap-[14px] text-[#aebbd0] text-[10px] font-medium tracking-[0.16em] uppercase">
            <span className="text-[#00a6d6]">{content.services.sectionNumber}</span>
            <span className="w-[66px] h-[1px] bg-[#ffffff33]" />
            {content.services.sectionTitle}
          </div>
          
          <div className="grid grid-cols-[1fr_1.4fr_0.85fr] items-end gap-[58px] mt-16 max-lg:grid-cols-1 max-lg:gap-7 max-lg:mt-[50px]">
            <p className="flex items-center gap-[14px] text-[#d6e5f1] text-[11px] font-semibold tracking-[0.17em] uppercase leading-[1.5]">
              <span className="w-[30px] h-[2px] bg-[#00a6d6]" />
              {content.services.eyebrow}
            </p>
            <h2 className="text-[clamp(38px,4vw,59px)] font-medium tracking-[-0.05em] leading-[1.1]">
              {content.services.heading}
            </h2>
            <p className="text-[#b7c4d8] text-[13px] leading-[1.85] max-lg:grid-col-2">{content.services.description}</p>
          </div>
        </div>
        
        <div className="relative malrone-section grid grid-cols-4 mt-[68px] border-t border-l border-[#ffffff26] max-lg:grid-cols-2 max-md:grid-cols-1">
          {content.services.items.map((service, index) => {
            const serviceImages = [
              '/images/service-1.webp',
              '/images/service-2.webp', 
              '/images/service-3.webp',
              '/images/service-4.webp',
              '/images/service-5.webp',
              '/images/service-6.webp',
              '/images/service-7.webp'
            ];
            return (
            <Link
              key={index}
              href={`/services/${service.title.toLowerCase().replace(/\s+&\s+/g, '-').replace(/\s+/g, '-')}`}
              className="relative min-h-[400px] border-r border-b border-[#ffffff26] hover:bg-[#00a6d617] transition-all rounded-2xl overflow-hidden group block"
            >
              {/* Service Image - Always Visible */}
              <div className="relative h-[180px] overflow-hidden">
                <Image 
                  src={serviceImages[index] || serviceImages[0]} 
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#03106d] to-transparent opacity-60" />
                <div className="absolute top-4 right-4 w-12 h-12 grid place-items-center border border-[#00a6d6] text-[#00a6d6] rounded-xl bg-white/10 backdrop-blur-sm">
                  <Icon name={service.icon as IconName} />
                </div>
              </div>
              
              <div className="relative z-10 p-[30px]">
                <div className="flex items-start justify-between text-[#ffffff52] text-[10px] mb-4">
                  <span>0{index + 1}</span>
                </div>
                <h3 className="text-[20px] font-medium leading-[1.3] mb-4">{service.title}</h3>
                <p className="text-[#aebbd0] text-[12px] leading-[1.75] mb-6">{service.description}</p>
                <span className="inline-flex items-center gap-2 text-[#00a6d6] text-[12px] font-medium group-hover:gap-3 transition-all">
                  Learn more <Icon name="arrow" className="size-4" />
                </span>
              </div>
            </Link>
          )})}

          
          <article className="flex flex-col items-start justify-center min-h-[400px] p-[30px] bg-[#00a6d6] hover:bg-[#08b3e3] border-r border-b border-[#ffffff26] rounded-2xl transition-colors">
            <p className="flex items-center gap-[14px] text-[#00255e] text-[11px] font-semibold tracking-[0.17em] uppercase leading-[1.5]">
              <span className="w-[30px] h-[2px] bg-[#03106d]" />
              {content.services.cta.eyebrow}
            </p>
            <h3 className="max-w-[250px] mt-[22px] text-[#00104b] text-[25px] font-medium">{content.services.cta.heading}</h3>
            <Link
              href="/contact"
              className="inline-flex min-h-[56px] items-center justify-center gap-7 px-6 mt-[30px] text-[13px] font-medium bg-white text-[#03106d] hover:-translate-y-0.5 transition-all rounded-full"
            >
              {content.services.cta.buttonText} <Icon name="arrow" />
            </Link>
          </article>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="malrone-section py-[145px] max-md:py-[95px]" id="capabilities">
        <div className="flex items-center gap-[14px] text-[#7a8495] text-[10px] font-medium tracking-[0.16em] uppercase">
          <span className="text-[#00a6d6]">{content.capabilities.sectionNumber}</span>
          <span className="w-[66px] h-[1px] bg-[#d5dee9]" />
          {content.capabilities.sectionTitle}
        </div>
        
        <div className="grid grid-cols-[0.92fr_1fr] gap-[112px] items-center mt-[70px] max-lg:grid-cols-1 max-lg:gap-[70px] max-lg:mt-[50px]">
          <div className="relative min-h-[610px] bg-[#f2f5f9] max-md:min-h-[450px] max-md:h-[450px]">
            <div className="absolute z-[-1] top-[-24px] left-[-24px] w-[42%] h-[46%] border-t-2 border-l-2 border-[#00a6d6]" />
            <Image
              src="/images/capabilities-main.webp"
              alt="Malrone branded safety helmets and protective equipment"
              fill
              className="object-cover"
            />
            <div className="absolute right-[-46px] bottom-9 flex min-w-[245px] flex-col p-[24px_28px] bg-[#03106d] text-[#b9c5d6] text-[11px] leading-[1.6] rounded-2xl max-md:right-[18px] max-md:bottom-[-28px]">
              <span className="text-white text-[17px] font-medium">{content.capabilities.imageCaption.highlight}</span>
              {content.capabilities.imageCaption.text}
            </div>
          </div>
          
          <div className="max-md:pt-6">
            <p className="flex items-center gap-[14px] text-[#1645a3] text-[11px] font-semibold tracking-[0.17em] uppercase leading-[1.5]">
              <span className="w-[30px] h-[2px] bg-[#00a6d6]" />
              {content.capabilities.eyebrow}
            </p>
            <h2 className="mt-5 text-[clamp(40px,4vw,60px)] font-medium tracking-[-0.05em] leading-[1.08]">
              {content.capabilities.heading}
            </h2>
            <p className="mt-7 text-[#263249] text-[18px] leading-[1.8]">{content.capabilities.leadText}</p>
            <ul className="grid grid-cols-2 gap-5 gap-x-6 mt-10 max-md:grid-cols-1">
              {content.capabilities.checklistItems.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-[#596579] text-[12px] leading-[1.65]">
                  <span className="grid w-[25px] h-[25px] flex-[0_0_25px] place-items-center rounded-full bg-[#e5f7fb] text-[#00a6d6]">
                    <Icon name="check" className="size-4" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="relative overflow-hidden py-[105px] bg-gradient-to-br from-[#03106dfa] to-[#0f3591f5] text-white">
        <Image
          src="/images/values-1.webp"
          alt=""
          fill
          className="object-cover mix-blend-overlay opacity-50"
        />
        <div className="absolute top-[-310px] right-[-280px] w-[700px] h-[700px] border border-[#00a6d65c] rotate-45">
          <div className="absolute inset-[90px] border border-[#00a6d647]" />
          <div className="absolute inset-[180px] border border-[#00a6d647]" />
        </div>
        
        <div className="relative malrone-section grid grid-cols-[0.5fr_1.75fr_0.65fr] gap-[75px] items-start max-lg:grid-cols-1 max-lg:gap-[50px]">
          <div className="flex items-center gap-[14px] text-[#aebbd0] text-[10px] font-medium tracking-[0.16em] uppercase">
            <span className="text-[#00a6d6]">{content.vision.sectionNumber}</span>
            <span className="w-[66px] h-[1px] bg-[#ffffff33]" />
            {content.vision.sectionTitle}
          </div>
          
          <blockquote className="text-[clamp(30px,3.4vw,50px)] font-normal tracking-[-0.04em] leading-[1.35]">
            "{content.vision.quote}"
          </blockquote>
          
          <div className="flex flex-col gap-[10px] pt-3 text-[#b4c3d8] text-[12px] leading-[1.75] max-lg:col-start-2">
            <span className="text-[#00a6d6] text-[10px] font-semibold tracking-[0.15em] uppercase">
              {content.vision.note.label}
            </span>
            {content.vision.note.text}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="malrone-section py-[140px] max-md:py-[95px]" id="values">
        <div className="flex items-center gap-[14px] text-[#7a8495] text-[10px] font-medium tracking-[0.16em] uppercase">
          <span className="text-[#00a6d6]">{content.values.sectionNumber}</span>
          <span className="w-[66px] h-[1px] bg-[#d5dee9]" />
          {content.values.sectionTitle}
        </div>
        
        <div className="grid grid-cols-[1fr_0.63fr] items-end gap-[100px] mt-[65px] max-lg:grid-cols-1 max-lg:gap-[46px] max-lg:mt-[50px]">
          <div>
            <p className="flex items-center gap-[14px] text-[#1645a3] text-[11px] font-semibold tracking-[0.17em] uppercase leading-[1.5]">
              <span className="w-[30px] h-[2px] bg-[#00a6d6]" />
              {content.values.eyebrow}
            </p>
            <h2 className="mt-5 text-[clamp(40px,4.3vw,66px)] font-medium tracking-[-0.05em] leading-[1.08]">
              {content.values.heading}
            </h2>
          </div>
          <p className="pb-2 text-[#6f7989] text-[13px] leading-[1.8]">{content.values.description}</p>
        </div>
        
        <div className="grid grid-cols-3 mt-[74px] border-t border-[#d5dee9] max-lg:grid-cols-1 max-lg:mt-[52px]">
          {content.values.items.map((value, i) => (
            <article key={i} className="relative min-h-[310px] p-[38px_42px] border-r border-[#d5dee9] first:border-l max-lg:min-h-[260px] max-lg:border-b max-lg:border-l max-lg:last:border-r">
              <span className="text-[#00a6d6] text-[10px] font-medium">{value.number}</span>
              <Icon name="spark" className="absolute top-[38px] right-[38px] w-[25px] text-[#1645a3]" />
              <h3 className="mt-[76px] text-[#03106d] text-[24px] font-medium max-lg:mt-[56px]">{value.name}</h3>
              <p className="mt-[18px] text-[#6c7789] text-[12px] leading-[1.8]">{value.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Projects Showcase Section */}
      <section className="malrone-section py-[112px] max-md:py-[90px]">
        <div className="text-center mb-16">
          <p className="flex items-center justify-center gap-[14px] text-[#1645a3] text-[11px] font-semibold tracking-[0.17em] uppercase mb-4">
            <span className="w-[30px] h-[2px] bg-[#00a6d6]" />
            Our Work
            <span className="w-[30px] h-[2px] bg-[#00a6d6]" />
          </p>
          <h2 className="text-[clamp(40px,4.3vw,66px)] font-medium text-[#03106d] tracking-[-0.05em]">
            Recent Projects
          </h2>
          <p className="mt-4 text-[#6b7586] text-[14px] max-w-2xl mx-auto">
            Delivering complex engineering solutions across Sub-Saharan Africa
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            { title: "Industrial Fabrication Facility", category: "Civil Construction", image: "/images/project-1.webp" },
            { title: "Marine Logistics Terminal", category: "Marine Operations", image: "/images/service-2.webp" },
            { title: "Water Treatment Plant", category: "Process Engineering", image: "/images/service-3.webp" },
            { title: "Offshore Platform Support", category: "Marine & Fabrication", image: "/images/service-4.webp" }
          ].map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative h-[400px] rounded-2xl overflow-hidden"
            >
              <Image src={project.image} alt={project.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#03106d] via-[#03106d80] to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <span className="text-[#00a6d6] text-[11px] font-semibold tracking-wider uppercase">{project.category}</span>
                <h3 className="mt-2 text-[24px] font-medium">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Blog Section - Moved from bottom */}
      <section className="bg-[#f2f5f9] py-[112px] max-md:py-[90px]">
        <div className="malrone-section">
          <div className="text-center mb-16">
            <p className="inline-flex items-center gap-3 text-[#1645a3] text-[11px] font-semibold tracking-[0.17em] uppercase mb-4">
              <span className="w-[30px] h-[2px] bg-[#00a6d6]" />
              Insights & Updates
              <span className="w-[30px] h-[2px] bg-[#00a6d6]" />
            </p>
            <h2 className="text-[clamp(40px,4.3vw,66px)] font-medium text-[#03106d] tracking-[-0.05em] mb-4">
              Latest from Malrone
            </h2>
            <p className="text-[#6b7586] text-[14px] max-w-2xl mx-auto">
              Engineering insights, project updates and industry news
            </p>
          </div>

          {blogPosts.length > 0 ? (
            <>
              <div className="grid md:grid-cols-3 gap-8">
                {blogPosts.map((post: any, index: number) => (
                  <motion.div
                    key={post._id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link href={`/blog/${post.slug}`} className="group block h-full">
                      <div className="h-full border-2 border-[#d5dee9] rounded-2xl overflow-hidden hover:border-[#00a6d6] transition-all hover:-translate-y-1 bg-white">
                        <div className="relative h-[240px] overflow-hidden bg-[#f2f5f9]">
                          {post.featuredImage ? (
                            <Image
                              src={post.featuredImage}
                              alt={post.title}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#03106d] to-[#1645a3]">
                              <span className="text-white/20 text-6xl font-bold">{post.title.charAt(0)}</span>
                            </div>
                          )}
                        </div>
                        <div className="p-6">
                          <h3 className="text-[20px] font-medium text-[#03106d] leading-[1.3] mb-3 line-clamp-2 group-hover:text-[#1645a3] transition-colors">
                            {post.title}
                          </h3>
                          <p className="text-[#6b7586] text-[13px] leading-[1.7] line-clamp-3 mb-4">
                            {post.excerpt}
                          </p>
                          <span className="inline-flex items-center gap-2 text-[#00a6d6] text-[12px] font-medium">
                            Read article <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mt-12"
              >
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-3 px-8 py-4 border-2 border-[#03106d] text-[#03106d] text-[14px] font-medium rounded-full hover:bg-[#03106d] hover:text-white transition-all"
                >
                  View all articles <ArrowRight className="h-5 w-5" />
                </Link>
              </motion.div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-[#6b7586] text-[14px]">No blog posts yet. Check back soon!</p>
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section className="relative grid min-h-[570px] place-items-center overflow-hidden text-white text-center" id="contact">
        <Image
          src="/images/team-1.webp"
          alt="Malrone reception office"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#020a3af2] via-[#03106dd4] to-[#020a3af0]" />
        
        <div className="relative z-[2] flex max-w-[850px] flex-col items-center p-[80px_40px]">
          <p className="flex items-center gap-[14px] text-[#d6e5f1] text-[11px] font-semibold tracking-[0.17em] uppercase leading-[1.5]">
            <span className="w-[30px] h-[2px] bg-[#00a6d6]" />
            {content.contact.eyebrow}
          </p>
          <h2 className="mt-6 text-[clamp(42px,5vw,69px)] font-medium tracking-[-0.05em] leading-[1.1]">
            {content.contact.heading}
          </h2>
          <p className="max-w-[610px] mt-6 text-[#c2ccda] text-[14px] leading-[1.8]">
            {content.contact.description}
          </p>
          <div className="flex items-center gap-7 mt-[42px] flex-wrap max-md:flex-col max-md:w-full max-md:gap-[14px]">
            <a
              href={`mailto:${content.contact.email}`}
              className="inline-flex min-h-[56px] items-center justify-center gap-7 px-6 text-[13px] font-medium bg-[#00a6d6] text-[#00104b] hover:bg-[#35c4eb] transition-all hover:-translate-y-0.5 rounded-full max-md:w-full max-md:justify-between"
            >
              {content.contact.email} <Icon name="arrow" />
            </a>
            <a
              href={`tel:${content.contact.phone.replace(/\s/g, '')}`}
              className="inline-flex min-h-[56px] items-center justify-center gap-7 px-6 text-[13px] font-medium border border-[#ffffff8c] text-white hover:-translate-y-0.5 transition-all rounded-full max-md:w-full"
            >
              {content.contact.phone}
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
