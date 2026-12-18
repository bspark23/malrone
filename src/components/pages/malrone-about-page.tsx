'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';

export default function MalroneAboutPage() {
  const values = [
    {
      number: "01",
      name: "Transparency",
      text: "Open communication, accountable decisions and fair dealing with every client, partner and team.",
    },
    {
      number: "02",
      name: "Innovation",
      text: "Advanced engineering methods and fresh thinking applied to complex project challenges.",
    },
    {
      number: "03",
      name: "Technology",
      text: "Modern equipment and systems that improve precision, safety and delivery on every project.",
    },
  ];

  const capabilities = [
    "Integrated EPC delivery with one accountable team",
    "Strict quality controls and safety-first execution",
    "A highly skilled local workforce",
    "Marine and swamp operating capability",
    "BS/EN-compliant scaffolding and certified erectors",
    "Coverage from Port Harcourt to Lagos",
  ];

  return (
    <div className="font-['Lexend'] bg-white">
      {/* Hero Section */}
      <section className="px-3 pt-6 md:px-4 md:pt-6">
        <div className="relative min-h-[500px] overflow-hidden rounded-[28px] bg-[#03106d] text-white md:rounded-[36px]">
          <Image
            src="/images/about-main.webp"
            alt="About Malrone"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#010a3ad9] via-[#03106d99] to-[#03106d1a]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020a3680] to-transparent" />
          <div className="absolute inset-0 opacity-20 bg-[linear-gradient(#ffffff29_1px,transparent_1px),linear-gradient(90deg,#ffffff29_1px,transparent_1px)] bg-[length:84px_84px]" />
          <div className="relative z-[2] malrone-section py-20">
            <p className="flex items-center gap-[14px] text-[#d6e5f1] text-[11px] font-semibold tracking-[0.17em] uppercase leading-[1.5]">
              <span className="w-[30px] h-[2px] bg-[#00a6d6]" />
              About Malrone
            </p>
            <h1 className="max-w-[850px] mt-7 text-[clamp(42px,5vw,64px)] font-semibold tracking-[-0.05em] leading-[1.1]">
              Engineering with
              <br />
              <span className="text-transparent" style={{ WebkitTextStroke: '1.5px #ffffffc7' }}>
                accountability
              </span>
            </h1>
            <p className="max-w-[610px] mt-6 text-[#d2d9e6] text-[17px] leading-[1.75]">
              Learn more about Malrone Consolidated Limited, our integrated capabilities, and the values that guide our project delivery.
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="malrone-section py-[132px] max-md:py-[95px]">
        <div className="grid grid-cols-[1fr_0.82fr] gap-[120px] max-lg:grid-cols-1 max-lg:gap-[46px]">
          <div>
            <p className="flex items-center gap-[14px] text-[#1645a3] text-[11px] font-semibold tracking-[0.17em] uppercase leading-[1.5]">
              <span className="w-[30px] h-[2px] bg-[#00a6d6]" />
              Our Story
            </p>
            <h2 className="mt-5 text-[clamp(40px,4.3vw,66px)] font-medium tracking-[-0.05em] leading-[1.08]">
              29 years of engineering excellence
            </h2>
          </div>
          
          <div>
            <p className="text-[#263249] text-[18px] leading-[1.8]">
              Founded in 1997, Malrone Consolidated Limited has grown into a trusted indigenous engineering company delivering EPC and leasing solutions across Sub-Saharan Africa.
            </p>
            <p className="mt-6 text-[#6b7586] text-[14px] leading-[1.85]">
              We combine advanced engineering methods, strict quality controls and a highly skilled local workforce to deliver projects safely, on time and within budget. From design to delivery, every assignment is guided by precision, accountability and lasting local value.
            </p>
            <p className="mt-4 text-[#6b7586] text-[14px] leading-[1.85]">
              Our integrated approach reduces handoffs, improves accountability and keeps complex work moving—whether you need civil construction, mechanical and electrical installation, fabrication, marine logistics, or heavy equipment leasing.
            </p>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="bg-[#f2f5f9] py-[112px] max-md:py-[90px]">
        <div className="malrone-section">
          <div className="grid grid-cols-[0.92fr_1fr] gap-[112px] items-center max-lg:grid-cols-1 max-lg:gap-[70px]">
            <div className="relative min-h-[610px] bg-white max-md:min-h-[450px] max-md:h-[450px]">
              <div className="absolute z-[-1] top-[-24px] left-[-24px] w-[42%] h-[46%] border-t-2 border-l-2 border-[#00a6d6]" />
              <Image
                src="/images/about-grid-3.webp"
                alt="Malrone branded safety helmets and protective equipment"
                fill
                className="object-cover"
              />
              <div className="absolute right-[-46px] bottom-9 flex min-w-[245px] flex-col p-[24px_28px] bg-[#03106d] text-[#b9c5d6] text-[11px] leading-[1.6] max-md:right-[18px] max-md:bottom-[-28px] rounded-2xl">
                <span className="text-white text-[17px] font-medium">Safety first</span>
                Every site. Every shift.
              </div>
            </div>
            
            <div className="max-md:pt-6">
              <p className="flex items-center gap-[14px] text-[#1645a3] text-[11px] font-semibold tracking-[0.17em] uppercase leading-[1.5]">
                <span className="w-[30px] h-[2px] bg-[#00a6d6]" />
                Our Capabilities
              </p>
              <h2 className="mt-5 text-[clamp(40px,4vw,60px)] font-medium tracking-[-0.05em] leading-[1.08]">
                Local insight. International standards.
              </h2>
              <p className="mt-7 text-[#263249] text-[18px] leading-[1.8]">
                We pair engineering depth with the capacity to build, fabricate and lease under one roof.
              </p>
              <ul className="grid grid-cols-2 gap-5 gap-x-6 mt-10 max-md:grid-cols-1">
                {capabilities.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[#596579] text-[12px] leading-[1.65]">
                    <span className="grid w-[25px] h-[25px] flex-[0_0_25px] place-items-center rounded-full bg-[#e5f7fb] text-[#00a6d6]">
                      <Check className="h-4 w-4" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="malrone-section py-[140px] max-md:py-[95px]">
        <div>
          <p className="flex items-center gap-[14px] text-[#1645a3] text-[11px] font-semibold tracking-[0.17em] uppercase leading-[1.5]">
            <span className="w-[30px] h-[2px] bg-[#00a6d6]" />
            Our Core Values
          </p>
          <h2 className="mt-5 text-[clamp(40px,4.3vw,66px)] font-medium tracking-[-0.05em] leading-[1.08]">
            The standard behind every decision
          </h2>
          <p className="mt-6 text-[#6f7989] text-[13px] leading-[1.8] max-w-2xl">
            The way we work matters as much as what we deliver. These principles shape our relationships, our processes and our performance.
          </p>
        </div>
        
        <div className="grid grid-cols-3 mt-[74px] border-t border-[#d5dee9] max-lg:grid-cols-1 max-lg:mt-[52px]">
          {values.map((value, i) => (
            <article key={i} className="relative min-h-[310px] p-[38px_42px] border-r border-[#d5dee9] first:border-l max-lg:min-h-[260px] max-lg:border-b max-lg:border-l max-lg:last:border-r">
              <span className="text-[#00a6d6] text-[10px] font-medium">{value.number}</span>
              <h3 className="mt-[76px] text-[#03106d] text-[24px] font-medium max-lg:mt-[56px]">{value.name}</h3>
              <p className="mt-[18px] text-[#6c7789] text-[12px] leading-[1.8]">{value.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative grid min-h-[400px] place-items-center overflow-hidden text-white text-center bg-[#03106d]">
        <Image
          src="/images/values-2.webp"
          alt="Malrone team"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#020a3af2] via-[#03106dd4] to-[#020a3af0]" />
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(#ffffff29_1px,transparent_1px),linear-gradient(90deg,#ffffff29_1px,transparent_1px)] bg-[length:84px_84px]" />
        
        <div className="relative z-[2] flex max-w-[850px] flex-col items-center p-[80px_40px]">
          <p className="flex items-center gap-[14px] text-[#d6e5f1] text-[11px] font-semibold tracking-[0.17em] uppercase leading-[1.5]">
            <span className="w-[30px] h-[2px] bg-[#00a6d6]" />
            Work with Malrone
          </p>
          <h2 className="mt-6 text-[clamp(42px,5vw,69px)] font-medium tracking-[-0.05em] leading-[1.1]">
            Ready to start your next project?
          </h2>
          <p className="max-w-[610px] mt-6 text-[#c2ccda] text-[14px] leading-[1.8]">
            Tell us what you need to achieve. Our team will bring the engineering, assets and accountability to move it forward.
          </p>
          <div className="flex items-center gap-7 mt-[42px] flex-wrap max-md:flex-col max-md:w-full max-md:gap-[14px]">
            <Link
              href="/contact"
              className="inline-flex min-h-[56px] items-center justify-center gap-7 px-6 text-[13px] font-medium bg-[#00a6d6] text-[#00104b] hover:bg-[#35c4eb] transition-all hover:-translate-y-0.5 rounded-full max-md:w-full max-md:justify-between"
            >
              Start a conversation <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-[9px] pb-[5px] border-b border-[#ffffff8c] text-white text-[13px] font-medium"
            >
              Explore our services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
