// Placeholder constants for compatibility with template components
// These will be replaced with Malrone-specific content

export const PLACEHOLDER_IMAGE = '/images/placeholder.jpg';

export const HEDOBEC_VALUES = [
  'Transparency',
  'Innovation',
  'Technology',
  'Accountability',
];

export const HEDOBEC_STATS = [
  { value: '29', label: 'Years of Experience' },
  { value: '03', label: 'Service Lines' },
  { value: '03', label: 'Locations' },
  { value: '500+', label: 'Projects Delivered' },
];

export const HEDOBEC_INDUSTRIES = [
  {
    title: 'Oil & Gas',
    description: 'Engineering and construction support for upstream, midstream, and downstream operations.',
  },
  {
    title: 'Maritime',
    description: 'Marine vessels, houseboats, and offshore logistics solutions.',
  },
  {
    title: 'Energy',
    description: 'Power systems, electrical infrastructure, and renewable energy installations.',
  },
  {
    title: 'Construction',
    description: 'Civil engineering, building construction, and industrial facilities.',
  },
];

interface ServiceItem {
  slug: string;
  title: string;
  summary: string;
  description: string;
  href: string;
  image: string;
  features: string[];
  deliverables: string[];
}

export const HEDOBEC_SERVICES: ServiceItem[] = [
  {
    slug: 'civil-construction',
    title: 'Civil & Building Construction',
    summary: 'Heavy infrastructure, structural foundations, bridges and turnkey industrial facilities.',
    description: 'From greenfield site development to complex civil works, we deliver structural integrity and lasting value. Our civil engineering expertise includes deep foundations, earth retention systems, reinforced concrete structures, and industrial building envelopes designed to withstand demanding operational environments.',
    href: '/services/civil-construction',
    image: PLACEHOLDER_IMAGE,
    features: [
      'Site development and earthworks',
      'Structural foundations and concrete works',
      'Industrial building construction',
      'Bridge and infrastructure projects',
    ],
    deliverables: [
      'Site development and earthworks',
      'Structural foundations and concrete works',
      'Industrial building construction',
      'Bridge and infrastructure projects',
    ],
  },
  {
    slug: 'mechanical-electrical',
    title: 'Mechanical & Electrical',
    summary: 'Industrial electrical grids, HVAC, power systems, instrumentation and complex piping networks.',
    description: 'Complete M&E installation and commissioning for process facilities, oil and gas infrastructure, and industrial plants. We design, procure, install, and test electrical distribution systems, control and instrumentation networks, rotating equipment, and mechanical utilities to international standards.',
    href: '/services/mechanical-electrical',
    image: PLACEHOLDER_IMAGE,
    features: [
      'Electrical distribution systems',
      'Control and instrumentation',
      'HVAC and mechanical utilities',
      'Process piping networks',
    ],
    deliverables: [
      'Electrical distribution systems',
      'Control and instrumentation',
      'HVAC and mechanical utilities',
      'Process piping networks',
    ],
  },
  {
    slug: 'water-treatment',
    title: 'Water & Sewage Treatment',
    summary: 'Design, fabrication and commissioning of industrial effluent, sewage and drinking water plants.',
    description: 'Turnkey water and wastewater treatment solutions from concept to commissioning. We deliver clarification systems, filtration units, biological treatment plants, and potable water facilities engineered to meet discharge standards and operational reliability requirements.',
    href: '/services/water-treatment',
    image: PLACEHOLDER_IMAGE,
    features: [
      'Industrial effluent treatment',
      'Sewage treatment plants',
      'Drinking water facilities',
      'Filtration and clarification systems',
    ],
    deliverables: [
      'Industrial effluent treatment',
      'Sewage treatment plants',
      'Drinking water facilities',
      'Filtration and clarification systems',
    ],
  },
  {
    slug: 'structural-fabrication',
    title: 'Structural Fabrication',
    summary: 'High-tolerance steel works, pressure vessels, skids, manifolds and custom oilfield components.',
    description: 'In-house fabrication capabilities for structural steel, process equipment, and engineered assemblies. Our fabrication yard produces pressure vessels to ASME standards, process skids, pipe spools, manifolds, and custom steelwork with full material traceability and quality documentation.',
    href: '/services/structural-fabrication',
    image: PLACEHOLDER_IMAGE,
    features: [
      'ASME pressure vessels',
      'Process skids and modules',
      'Pipe spools and manifolds',
      'Structural steel fabrication',
    ],
    deliverables: [
      'ASME pressure vessels',
      'Process skids and modules',
      'Pipe spools and manifolds',
      'Structural steel fabrication',
    ],
  },
  {
    slug: 'scaffolding',
    title: 'Scaffolding Services',
    summary: 'BS/EN-compliant systems and certified erectors for high-altitude and offshore construction.',
    description: 'Safe access solutions for maintenance, construction, and shutdown activities. Our scaffolding services include system scaffold erection, suspended access platforms, insulation support systems, and emergency access structures erected by CISRS-certified personnel.',
    href: '/services/scaffolding',
    image: PLACEHOLDER_IMAGE,
    features: [
      'System scaffold erection',
      'Suspended access platforms',
      'High-altitude works',
      'CISRS-certified erectors',
    ],
    deliverables: [
      'System scaffold erection',
      'Suspended access platforms',
      'High-altitude works',
      'CISRS-certified erectors',
    ],
  },
  {
    slug: 'marine-vessels',
    title: 'Marine Vessels & Houseboats',
    summary: 'Houseboats, security vessels, tugs and barges built for swamp, creek and offshore operations.',
    description: 'Design, construction, and outfitting of steel-hulled vessels for shallow-water and swamp operations. We build and maintain houseboats for accommodation, crew boats, security patrol craft, and cargo barges engineered for Nigeria\'s coastal and riverine environments.',
    href: '/services/marine-vessels',
    image: PLACEHOLDER_IMAGE,
    features: [
      'Houseboats and accommodation vessels',
      'Crew boats and security craft',
      'Cargo barges and tugs',
      'Swamp and offshore operations',
    ],
    deliverables: [
      'Houseboats and accommodation vessels',
      'Crew boats and security craft',
      'Cargo barges and tugs',
      'Swamp and offshore operations',
    ],
  },
  {
    slug: 'equipment-leasing',
    title: 'Heavy Equipment Leasing',
    summary: 'Cranes, earthmovers, piling rigs and specialist oilfield machinery maintained to global standards.',
    description: 'Maintained fleet of heavy construction and oilfield equipment available for short- and long-term lease. Our inventory includes mobile cranes, excavators, bulldozers, drilling rigs, and support equipment backed by certified operators and maintenance programs.',
    href: '/services/equipment-leasing',
    image: PLACEHOLDER_IMAGE,
    features: [
      'Mobile cranes and lifting equipment',
      'Earthmoving machinery',
      'Piling rigs and foundation equipment',
      'Oilfield specialist equipment',
    ],
    deliverables: [
      'Mobile cranes and lifting equipment',
      'Earthmoving machinery',
      'Piling rigs and foundation equipment',
      'Oilfield specialist equipment',
    ],
  },
];

export function getHedobecService(slug: string) {
  return HEDOBEC_SERVICES.find((service) => service.slug === slug);
}
