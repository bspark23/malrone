'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Check } from 'lucide-react';

type IconName =
  | "building"
  | "crane"
  | "fabrication"
  | "marine"
  | "plant"
  | "scaffold"
  | "tools";

function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    building: <path d="M4 21V9l8-5 8 5v12M9 21v-6h6v6M8 10h.01M12 10h.01M16 10h.01" />,
    crane: <path d="M4 21h16M7 21V4h10M7 8h11l2 3M13 4l4 4M17 8v8M15 16h4" />,
    fabrication: <path d="m14.7 6.3 3-3 3 3-3 3M3 21l8.7-8.7M9 5l10 10M4 4l16 16m-17-3 4 4" />,
    marine: (
      <path d="M3 17c1.7 0 1.7 1 3.4 1s1.7-1 3.4-1 1.7 1 3.4 1 1.7-1 3.4-1 1.7 1 3.4 1M5 14h14l-2-6H7l-2 6ZM10 8V4h4v4" />
    ),
    plant: <path d="M4 21V10l5 3V8l5 3V4h5v17M3 21h18M8 17h.01M13 17h.01M18 17h.01" />,
    scaffold: (
      <path d="M5 3v18M19 3v18M5 7h14M5 13h14M5 19h14M5 7l14 6M19 7 5 13M5 13l14 6M19 13 5 19" />
    ),
    tools: (
      <path d="M14 6.5a4 4 0 0 0-5.5 5.5L3 17.5 6.5 21l5.5-5.5A4 4 0 0 0 17.5 10L15 12.5 11.5 9 14 6.5Z" />
    ),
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

export default function MalroneServicesPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const services = [
    {
      icon: "building",
      category: "Construction",
      number: "01",
      title: "Civil & Building Construction",
      description: "Heavy infrastructure, structural foundations, bridges and turnkey industrial facilities — from greenfield site development to complex civil works built to last.",
      tags: ["Deep foundations", "Reinforced concrete", "Industrial buildings", "Earth retention"],
      image: "/images/service-1.webp"
    },
    {
      icon: "tools",
      category: "Industrial & M&E",
      number: "02",
      title: "Mechanical & Electrical",
      description: "Industrial electrical grids, HVAC, power systems, instrumentation and piping — designed, procured, installed and tested to international standards.",
      tags: ["Power distribution", "HVAC", "Instrumentation"],
      image: "/images/service-2.webp"
    },
    {
      icon: "plant",
      category: "Industrial & M&E",
      number: "03",
      title: "Water & Sewage Treatment",
      description: "Turnkey effluent, sewage and drinking-water plants from concept to commissioning — engineered to meet discharge and reliability standards.",
      tags: ["Clarification", "Filtration", "Biological treatment"],
      image: "/images/service-3.webp"
    },
    {
      icon: "fabrication",
      category: "Industrial & M&E",
      number: "04",
      title: "Structural Fabrication",
      description: "High-tolerance steel works, pressure vessels to ASME standards, process skids, pipe spools and manifolds — with full material traceability.",
      tags: ["Pressure vessels", "Process skids", "Pipe spools"],
      image: "/images/service-4.webp"
    },
    {
      icon: "scaffold",
      category: "Plant & Access",
      number: "05",
      title: "Scaffolding Services",
      description: "BS/EN-compliant system scaffolds and suspended access, erected by CISRS-certified personnel for construction, maintenance and shutdowns.",
      tags: ["System scaffold", "Suspended access", "Offshore-ready"],
      image: "/images/service-5.webp"
    },
    {
      icon: "marine",
      category: "Marine",
      number: "06",
      title: "Marine Vessels & Houseboats",
      description: "Steel-hulled houseboats, security vessels, tugs and barges designed and built for swamp, creek and offshore operations in Nigerian waters.",
      tags: ["Houseboats", "Crew & security boats", "Barges"],
      image: "/images/service-6.webp"
    },
    {
      icon: "crane",
      category: "Plant & Access",
      number: "07",
      title: "Heavy Equipment Leasing",
      description: "Cranes, earthmovers, piling rigs and specialist oilfield machinery — maintained to global standards, with certified operators, for short- or long-term lease.",
      tags: ["Mobile cranes", "Earthmovers", "Piling rigs", "Certified operators"],
      image: "/images/service-7.webp"
    },
  ];

  const categories = ['All services', 'Construction', 'Industrial & M&E', 'Marine', 'Plant & Access'];
  
  const filteredServices = activeFilter === 'all' 
    ? services 
    : services.filter(s => s.category === activeFilter);

  return (
    <div className="font-['Lexend'] bg-white">
      {/* Hero Section */}
      <section className="px-3 pt-6 md:px-4 md:pt-6">
        <div className="relative min-h-[640px] overflow-hidden rounded-[28px] bg-[#03106d] text-white md:rounded-[36px] lg:min-h-[600px]">
          <Image
            src="/images/about-main.webp"
            alt="Malrone services"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#010a3ad9] via-[#03106d99] to-[#03106d1a]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020a3680] to-transparent" />
          <div className="absolute inset-0 opacity-20 bg-[linear-gradient(#ffffff29_1px,transparent_1px),linear-gradient(90deg,#ffffff29_1px,transparent_1px)] bg-[length:84px_84px]" />
          
          <div className="relative z-[2] malrone-section py-20">
            <p className="flex items-center gap-[14px] text-[#d6e5f1] text-[11px] font-semibold tracking-[0.17em] uppercase leading-[1.5]">
              <span className="w-[30px] h-[2px] bg-[#00a6d6]" />
              Services & Solutions
            </p>
            <h1 className="max-w-[850px] mt-7 text-[clamp(54px,7vw,104px)] font-semibold tracking-[-0.055em] leading-[0.96]">
              Built to deliver
              <br />
              <span className="text-transparent" style={{ WebkitTextStroke: '1.5px #ffffffc7' }}>
                from concept to operation
              </span>
            </h1>
            <p className="max-w-[610px] mt-[34px] text-[#d2d9e6] text-[17px] leading-[1.75]">
              Our capabilities work independently or as one integrated solution — reducing handoffs, improving accountability and keeping complex work moving.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="malrone-section pt-[80px] pb-8" id="services">
        <div className="flex items-center justify-between gap-6 flex-wrap max-md:flex-col max-md:items-start">
          <div className="flex items-center gap-4 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat === 'All services' ? 'all' : cat)}
                className={`px-5 py-2.5 text-[13px] font-medium rounded-full transition-all ${
                  (cat === 'All services' && activeFilter === 'all') || cat === activeFilter
                    ? 'bg-[#03106d] text-white'
                    : 'bg-[#f2f5f9] text-[#596579] hover:bg-[#e5eaf1]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="text-[13px] text-[#6b7586]">
            <strong className="text-[#03106d]">{filteredServices.length}</strong> capabilities
          </span>
        </div>
      </section>

      {/* Intro Text */}
      <section className="malrone-section pb-[60px]">
        <div className="max-w-[800px]">
          <h2 className="text-[clamp(32px,4vw,48px)] font-medium text-[#03106d] tracking-[-0.05em] leading-[1.1]">
            Seven capabilities.<br />
            One accountable partner.
          </h2>
          <p className="mt-5 text-[#6b7586] text-[15px] leading-[1.85]">
            Pick a capability on its own, or combine them under one integrated scope. Each card shows what we actually deliver — no repeated placeholder imagery.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="malrone-section pb-[112px] max-md:pb-[90px]">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => (
            <Link
              key={service.title}
              href={`/services/${service.title.toLowerCase().replace(/\s+&\s+/g, '-').replace(/\s+/g, '-')}`}
              className="group block"
            >
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border-2 border-[#d5dee9] bg-white transition-all hover:-translate-y-1 hover:border-[#00a6d6]">
                {/* Service Image */}
                <div className="relative h-[240px] overflow-hidden bg-[#f2f5f9]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#03106d]/80 to-transparent" />

                  {/* Badge with number */}
                  <div className="absolute left-4 top-4">
                    <div className="flex size-12 items-center justify-center rounded-full border-2 border-white/30 bg-[#03106d] text-[15px] font-bold text-white">
                      {service.number}
                    </div>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute right-4 top-4">
                    <span className="inline-flex items-center rounded-full bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#03106d]">
                      {service.category}
                    </span>
                  </div>
                </div>

                {/* Service Content */}
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="mb-3 text-[20px] font-semibold leading-[1.2] text-[#03106d] transition-colors group-hover:text-[#1645a3]">
                    {service.title}
                  </h2>
                  <p className="mb-4 flex-1 text-[14px] leading-[1.7] text-[#596579]">
                    {service.description}
                  </p>

                  {/* Tags */}
                  <div className="mb-4 flex flex-wrap items-center gap-2">
                    {service.tags.slice(0, 3).map((tag, i) => (
                      <span key={i} className="rounded-full bg-[#e8f4f8] px-2.5 py-1 text-[10px] font-medium text-[#1645a3]">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#00a6d6] transition-all group-hover:gap-3">
                    View capability <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>

      {/* How We Deliver */}
      <section className="bg-[#f2f5f9] py-[112px] max-md:py-[90px]">
        <div className="malrone-section">
          <div className="text-center mb-16">
            <h2 className="text-[clamp(32px,4vw,48px)] font-medium text-[#03106d] tracking-[-0.05em] mb-4">
              How we deliver
            </h2>
            <p className="text-[#6b7586] text-[15px] max-w-2xl mx-auto">
              One workflow across every capability — so handovers between trades don't become handovers between vendors.
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-6 max-md:gap-4">
            {[
              { step: "01", title: "Assess", desc: "Site visit, scope and load/condition review." },
              { step: "02", title: "Design", desc: "Engineering to applicable standards and codes." },
              { step: "03", title: "Procure & fabricate", desc: "Sourcing and in-house fabrication with traceability." },
              { step: "04", title: "Install", desc: "Certified crews, managed HSE on site." },
              { step: "05", title: "Commission", desc: "Testing, handover documentation and support." },
            ].map((item, i) => (
              <div key={i} className="p-6 bg-white rounded-xl border-2 border-[#d5dee9]">
                <span className="text-[#00a6d6] text-[11px] font-bold tracking-wider">STEP {item.step}</span>
                <h3 className="text-[#03106d] text-[18px] font-medium mt-3 mb-2">{item.title}</h3>
                <p className="text-[#6b7586] text-[13px] leading-[1.7]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section with Form */}
      <section className="relative overflow-hidden py-[112px] bg-[#03106d] text-white max-md:py-[90px]">
        <Image
          src="/images/values-3.webp"
          alt="Malrone team"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#020a3af2] via-[#03106dd4] to-[#020a3af0]" />
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(#ffffff29_1px,transparent_1px),linear-gradient(90deg,#ffffff29_1px,transparent_1px)] bg-[length:84px_84px]" />
        
        <div className="relative malrone-section max-w-3xl mx-auto text-center">
          <h2 className="text-[clamp(42px,5vw,60px)] font-medium tracking-[-0.05em] leading-[1.1] mb-4">
            Have a complex brief?
          </h2>
          <p className="text-[#b4c3d8] text-[16px] leading-[1.8] mb-10">
            Tell us the scope, timeline and location. We'll respond with the right capability mix and approach — info@malrone.com.ng
          </p>

          <Link
            href="/contact"
            className="inline-flex min-h-[56px] items-center justify-center gap-3 px-8 text-[14px] font-medium bg-[#00a6d6] text-white hover:bg-[#35c4eb] transition-all rounded-full"
          >
            Talk to our team <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
