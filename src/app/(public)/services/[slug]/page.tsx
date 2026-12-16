import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { notFound } from 'next/navigation';

type ServiceDetails = {
  title: string;
  description: string;
  fullDescription: string;
  capabilities: string[];
  image: string;
};

const servicesData: Record<string, ServiceDetails> = {
  'civil-building-construction': {
    title: 'Civil & Building Construction',
    description: 'Heavy infrastructure, structural foundations, bridges and turnkey industrial facilities.',
    fullDescription: 'From greenfield site development to complex civil works, we deliver structural integrity and lasting value. Our civil engineering expertise includes deep foundations, earth retention systems, reinforced concrete structures, and industrial building envelopes designed to withstand demanding operational environments.',
    capabilities: [
      'Site development and earthworks',
      'Deep foundations (piles, caissons)',
      'Reinforced concrete structures',
      'Industrial building construction',
      'Bridge and infrastructure works',
      'Turnkey facility delivery'
    ],
    image: '/assets/safety-capability.webp'
  },
  'mechanical-electrical': {
    title: 'Mechanical & Electrical',
    description: 'Industrial electrical grids, HVAC, power systems, instrumentation and complex piping networks.',
    fullDescription: 'Complete M&E installation and commissioning for process facilities, oil and gas infrastructure, and industrial plants. We design, procure, install, and test electrical distribution systems, control and instrumentation networks, rotating equipment, and mechanical utilities to international standards.',
    capabilities: [
      'Electrical distribution systems',
      'Control & instrumentation',
      'HVAC systems',
      'Power generation & distribution',
      'Complex piping networks',
      'Rotating equipment installation'
    ],
    image: '/assets/malrone-office.webp'
  },
  'water-sewage-treatment': {
    title: 'Water & Sewage Treatment',
    description: 'Design, fabrication and commissioning of industrial effluent, sewage and drinking water plants.',
    fullDescription: 'Turnkey water and wastewater treatment solutions from concept to commissioning. We deliver clarification systems, filtration units, biological treatment plants, and potable water facilities engineered to meet discharge standards and operational reliability requirements.',
    capabilities: [
      'Effluent treatment plants',
      'Sewage treatment systems',
      'Potable water facilities',
      'Clarification systems',
      'Filtration units',
      'Biological treatment'
    ],
    image: '/assets/safety-capability.webp'
  },
  'structural-fabrication': {
    title: 'Structural Fabrication',
    description: 'High-tolerance steel works, pressure vessels, skids, manifolds and custom oilfield components.',
    fullDescription: 'In-house fabrication capabilities for structural steel, process equipment, and engineered assemblies. Our fabrication yard produces pressure vessels to ASME standards, process skids, pipe spools, manifolds, and custom steelwork with full material traceability and quality documentation.',
    capabilities: [
      'ASME pressure vessels',
      'Process skids',
      'Pipe spools & manifolds',
      'Structural steelwork',
      'Custom fabrication',
      'Quality documentation'
    ],
    image: '/assets/malrone-office.webp'
  },
  'scaffolding-services': {
    title: 'Scaffolding Services',
    description: 'BS/EN-compliant systems and certified erectors for high-altitude and offshore construction.',
    fullDescription: 'Safe access solutions for maintenance, construction, and shutdown activities. Our scaffolding services include system scaffold erection, suspended access platforms, insulation support systems, and emergency access structures erected by CISRS-certified personnel.',
    capabilities: [
      'System scaffold erection',
      'Suspended access platforms',
      'Insulation support systems',
      'Emergency access structures',
      'CISRS-certified personnel',
      'BS/EN compliance'
    ],
    image: '/assets/safety-capability.webp'
  },
  'marine-vessels-houseboats': {
    title: 'Marine Vessels & Houseboats',
    description: 'Houseboats, security vessels, tugs and barges built for swamp, creek and offshore operations.',
    fullDescription: 'Design, construction, and outfitting of steel-hulled vessels for shallow-water and swamp operations. We build and maintain houseboats for accommodation, crew boats, security patrol craft, and cargo barges engineered for Nigeria\'s coastal and riverine environments.',
    capabilities: [
      'Houseboat construction',
      'Crew boats',
      'Security vessels',
      'Cargo barges',
      'Marine maintenance',
      'Custom vessel design'
    ],
    image: '/assets/malrone-office.webp'
  },
  'heavy-equipment-leasing': {
    title: 'Heavy Equipment Leasing',
    description: 'Cranes, earthmovers, piling rigs and specialist oilfield machinery maintained to global standards.',
    fullDescription: 'Maintained fleet of heavy construction and oilfield equipment available for short- and long-term lease. Our inventory includes mobile cranes, excavators, bulldozers, drilling rigs, and support equipment backed by certified operators and maintenance programs.',
    capabilities: [
      'Mobile cranes',
      'Excavators & earthmovers',
      'Piling rigs',
      'Drilling equipment',
      'Certified operators',
      'Maintenance programs'
    ],
    image: '/assets/safety-capability.webp'
  }
};

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = servicesData[slug];
  
  if (!service) {
    notFound();
  }

  const otherServices = Object.entries(servicesData).filter(
    ([serviceSlug]) => serviceSlug !== slug,
  );

  return (
    <div className="font-['Lexend'] bg-white">
      {/* Hero Section */}
      <section className="px-3 pt-6 md:px-4 md:pt-6">
        <div className="relative min-h-[500px] overflow-hidden rounded-[28px] bg-[#03106d] text-white md:rounded-[36px]">
          <Image
            src={service.image}
            alt={service.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#010a3afa] via-[#03106de0] to-[#03106d38]" />
          
          <div className="relative z-[2] malrone-section py-20">
            <p className="flex items-center gap-[14px] text-[#d6e5f1] text-[11px] font-semibold tracking-[0.17em] uppercase leading-[1.5]">
              <span className="w-[30px] h-[2px] bg-[#00a6d6]" />
              Service Details
            </p>
            <h1 className="max-w-[800px] mt-7 text-[clamp(42px,5vw,64px)] font-semibold tracking-[-0.05em] leading-[1.1]">
              <span className="text-transparent" style={{ WebkitTextStroke: '1.5px #ffffffc7' }}>
                {service.title}
              </span>
            </h1>
            <p className="max-w-[610px] mt-6 text-[#d2d9e6] text-[17px] leading-[1.75]">
              {service.description}
            </p>
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="malrone-section py-[112px] max-md:py-[90px]">
        <div className="grid lg:grid-cols-[1fr_0.5fr] gap-[80px] max-lg:gap-[50px]">
          <div>
            <h2 className="text-[clamp(32px,4vw,48px)] font-medium text-[#03106d] tracking-[-0.05em] mb-6">
              Overview
            </h2>
            <p className="text-[#263249] text-[17px] leading-[1.8] mb-8">
              {service.fullDescription}
            </p>

            <h3 className="text-[24px] font-medium text-[#03106d] mb-6">Key Capabilities</h3>
            <ul className="grid gap-4">
              {service.capabilities.map((cap: string, i: number) => (
                <li key={i} className="flex items-start gap-3 text-[#596579] text-[15px] leading-[1.65]">
                  <span className="grid w-[25px] h-[25px] flex-[0_0_25px] place-items-center rounded-full bg-[#e5f7fb] text-[#00a6d6] mt-0.5">
                    <Check className="size-4" />
                  </span>
                  {cap}
                </li>
              ))}
            </ul>
          </div>

          {/* CTA Sidebar */}
          <div>
            <div className="sticky top-24 p-8 bg-gradient-to-br from-[#03106d] to-[#1645a3] rounded-2xl text-white">
              <h3 className="text-[24px] font-medium mb-4">Discuss This Capability</h3>
              <p className="text-[#b4c3d8] text-[14px] mb-6">
                Tell us about your project requirements. Our team will respond with the right solution.
              </p>
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-3 px-6 py-4 text-[14px] font-medium bg-[#00a6d6] text-white hover:bg-[#35c4eb] transition-all rounded-full"
              >
                Start a conversation <ArrowRight className="h-5 w-5" />
              </Link>
              
              <div className="mt-8 pt-8 border-t border-white/20">
                <p className="text-[13px] text-[#c5cfdf] mb-2">Email us directly</p>
                <a href="mailto:info@malrone.com.ng" className="text-[#00a6d6] text-[14px] font-medium hover:underline">
                  info@malrone.com.ng
                </a>
              </div>
              
              <div className="mt-4">
                <p className="text-[13px] text-[#c5cfdf] mb-2">Call us</p>
                <a href="tel:+2347033578650" className="text-white text-[16px] font-medium hover:text-[#00a6d6] transition-colors">
                  +234 703 357 8650
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-[#f2f5f9] py-[112px] max-md:py-[90px]">
        <div className="malrone-section">
          <h2 className="text-[clamp(32px,4vw,48px)] font-medium text-[#03106d] tracking-[-0.05em] mb-12 text-center">
            Other Services
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherServices.map(([serviceSlug, otherService]) => (
              <Link
                key={serviceSlug}
                href={`/services/${serviceSlug}`}
                className="group overflow-hidden rounded-2xl border border-[#d5dee9] bg-white transition-colors hover:border-[#00a6d6]"
              >
                <div className="relative h-44 overflow-hidden bg-[#e8edf3]">
                  <Image
                    src={otherService.image}
                    alt={otherService.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="mb-2 text-[18px] font-semibold text-[#03106d]">
                    {otherService.title}
                  </h3>
                  <p className="text-[14px] leading-[1.7] text-[#596579]">
                    {otherService.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-3 px-8 py-4 border-2 border-[#03106d] text-[#03106d] text-[14px] font-medium rounded-full hover:bg-[#03106d] hover:text-white transition-all"
            >
              View all services <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
