'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, Sparkles, Award, Users, Target } from 'lucide-react';
import { motion } from 'framer-motion';
import useSWR from 'swr';
import { blogAPI } from '@/services/blog.api';
import { contentAPI } from '@/services/content.api';
import HeroSlider from '@/components/shared/hero-slider';
import CountingNumber from '@/components/shared/counting-number';
import WaveDivider from '@/components/shared/wave-divider';
import BlogCarouselfrom '@/components/shared/blog-carousel';

export default function MalroneHomeEnhanced() {
  // Fetch blog posts from API
  const { data: blogData } = useSWR('/blog?limit=6', () => 
    blogAPI.getAllPosts({ page: 1, limit: 6 })
  );

  // Fetch site content from API
  const { data: siteContent } = useSWR('/content', contentAPI.getContent);

  const posts = blogData?.data || [];

  // Hero slides - will come from API
  const heroSlides = [
    {
      id: '1',
      title: 'Innovate more. Achieve more.',
      subtitle: 'Indigenous Engineering Excellence',
      description: 'One accountable partner for engineering, construction, fabrication and marine logistics across Sub-Saharan Africa.',
      image: '/assets/safety-capability.webp',
      cta: {
        text: 'Explore our expertise',
        href: '/services',
      },
    },
    {
      id: '2',
      title: 'Engineering with Accountability',
      subtitle: 'Since 1997',
      description: 'Delivering complex engineering solutions with precision, safety, and lasting local value.',
      image: '/assets/malrone-office.webp',
      cta: {
        text: 'Discover Malrone',
        href: '/about',
      },
    },
  ];

  return (
    <div className="font-['Lexend'] bg-white overflow-x-hidden">
      {/* Hero Slider with Wave */}
      <HeroSlider slides={heroSlides} />

      {/* Animated Stats Section */}
      <section className="malrone-section py-20 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="inline-flex items-center gap-3 text-[#00a6d6] text-[11px] font-semibold tracking-[0.17em] uppercase mb-4">
            <span className="w-[30px] h-[2px] bg-[#00a6d6]" />
            Our Track Record
            <span className="w-[30px] h-[2px] bg-[#00a6d6]" />
          </p>
          <h2 className="text-[clamp(32px,4vw,48px)] font-medium text-[#03106d] tracking-[-0.05em]">
            Built for Demanding Environments
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: 29, suffix: '+', label: 'Years of Experience', icon: Award },
            { value: 500, suffix: '+', label: 'Projects Delivered', icon: Target },
            { value: 50, suffix: '+', label: 'Team Members', icon: Users },
            { value: 7, suffix: '', label: 'Service Lines', icon: Sparkles },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative group"
            >
              <div className="text-center p-8 rounded-2xl border-2 border-[#d5dee9] hover:border-[#00a6d6] transition-all hover:-translate-y-1 bg-white">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#e5f7fb] text-[#00a6d6] mb-4 group-hover:scale-110 transition-transform">
                  <stat.icon className="h-8 w-8" />
                </div>
                <div className="text-[42px] md:text-[52px] font-semibold text-[#03106d] leading-none mb-2">
                  <CountingNumber end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-[13px] text-[#6b7586] tracking-wide">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Section with Logo Animation */}
      <section className="relative bg-[#f2f5f9] py-20 md:py-28 overflow-hidden">
        {/* Background Logo Watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-[0.03]">
          <Image
            src="/images/logo.svg"
            alt=""
            fill
            className="object-contain"
          />
        </div>

        <div className="malrone-section relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="flex items-center gap-3 text-[#1645a3] text-[11px] font-semibold tracking-[0.17em] uppercase mb-4">
                <span className="w-[30px] h-[2px] bg-[#00a6d6]" />
                About Malrone
              </p>
              <h2 className="text-[clamp(36px,4.3vw,56px)] font-medium text-[#03106d] tracking-[-0.05em] leading-[1.1] mb-6">
                Complex challenges.
                <br />
                <span className="text-[#1645a3]">Precisely delivered.</span>
              </h2>
              <p className="text-[#263249] text-[18px] leading-[1.8] mb-6">
                Malrone Consolidated Limited is an indigenous engineering company delivering EPC and leasing solutions across complex engineering, infrastructure development and marine logistics.
              </p>
              <p className="text-[#6b7586] text-[15px] leading-[1.85] mb-8">
                We combine advanced engineering methods, strict quality controls and a highly skilled local workforce to deliver projects safely, on time and within budget.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-3 px-6 py-3 bg-[#03106d] text-white text-[13px] font-medium rounded-full hover:bg-[#1645a3] transition-all hover:-translate-y-0.5"
              >
                Learn more about us <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            {/* Image with Curved Border */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative h-[500px] rounded-[2.5rem] overflow-hidden border-4 border-white shadow-2xl">
                <Image
                  src="/assets/safety-capability.webp"
                  alt="Malrone engineering team"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 p-6 bg-[#00a6d6] text-white rounded-2xl shadow-xl">
                <div className="text-[32px] font-bold leading-none mb-1">29+</div>
                <div className="text-[11px] opacity-90">Years Experience</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid with Curved Cards */}
      <section className="relative malrone-section py-20 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="inline-flex items-center gap-3 text-[#1645a3] text-[11px] font-semibold tracking-[0.17em] uppercase mb-4">
            <span className="w-[30px] h-[2px] bg-[#00a6d6]" />
            Our Capabilities
            <span className="w-[30px] h-[2px] bg-[#00a6d6]" />
          </p>
          <h2 className="text-[clamp(36px,4vw,56px)] font-medium text-[#03106d] tracking-[-0.05em] mb-4">
            Eight Integrated Service Lines
          </h2>
          <p className="max-w-2xl mx-auto text-[#6b7586] text-[15px] leading-[1.75]">
            Our capabilities work independently or as one integrated solution—reducing handoffs and improving accountability.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Civil & Building Construction', icon: '🏗️', desc: 'Heavy infrastructure and turnkey industrial facilities' },
            { title: 'Mechanical & Electrical', icon: '⚡', desc: 'Complete M&E installation and commissioning' },
            { title: 'Water & Sewage Treatment', icon: '💧', desc: 'Industrial effluent and potable water plants' },
            { title: 'Structural Fabrication', icon: '🔧', desc: 'ASME vessels and custom steelwork' },
            { title: 'Scaffolding Services', icon: '🪜', desc: 'BS/EN-compliant safe access solutions' },
            { title: 'Marine Vessels', icon: '⛵', desc: 'Houseboats and offshore craft' },
          ].map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 rounded-3xl border-2 border-[#d5dee9] hover:border-[#00a6d6] bg-white hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-[20px] font-medium text-[#03106d] mb-3 group-hover:text-[#1645a3] transition-colors">
                {service.title}
              </h3>
              <p className="text-[#6b7586] text-[13px] leading-[1.7] mb-4">
                {service.desc}
              </p>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-[#00a6d6] text-[12px] font-medium"
              >
                Learn more <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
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
            href="/services"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#03106d] text-white text-[14px] font-medium rounded-full hover:bg-[#1645a3] transition-all hover:-translate-y-0.5"
          >
            View all services <ArrowRight className="h-5 w-5" />
          </Link>
        </motion.div>
      </section>

      {/* Blog Section */}
      {posts.length > 0 && (
        <section className="relative bg-[#f2f5f9] py-20 md:py-28">
          <WaveDivider flip color="#f2f5f9" className="top-0" />
          
          <div className="malrone-section">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <p className="inline-flex items-center gap-3 text-[#1645a3] text-[11px] font-semibold tracking-[0.17em] uppercase mb-4">
                <span className="w-[30px] h-[2px] bg-[#00a6d6]" />
                Insights & Updates
                <span className="w-[30px] h-[2px] bg-[#00a6d6]" />
              </p>
              <h2 className="text-[clamp(36px,4vw,56px)] font-medium text-[#03106d] tracking-[-0.05em] mb-4">
                Latest from Malrone
              </h2>
              <p className="max-w-2xl mx-auto text-[#6b7586] text-[15px] leading-[1.75]">
                Company updates, project insights, and engineering perspectives.
              </p>
            </motion.div>

            <BlogCarousel posts={posts} />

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
          </div>

          <WaveDivider color="#ffffff" className="bottom-0" />
        </section>
      )}

      {/* CTA Section with Gradient */}
      <section className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-br from-[#03106d] via-[#1645a3] to-[#03106d] text-white">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute w-96 h-96 bg-[#00a6d6] rounded-full blur-3xl -top-48 -left-48 animate-pulse" />
          <div className="absolute w-96 h-96 bg-[#00a6d6] rounded-full blur-3xl -bottom-48 -right-48 animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="malrone-section relative z-10 text-center"
        >
          <h2 className="text-[clamp(36px,5vw,64px)] font-semibold tracking-[-0.05em] leading-[1.1] mb-6">
            Ready to start your next project?
          </h2>
          <p className="max-w-2xl mx-auto text-[#c2ccda] text-[17px] leading-[1.75] mb-10">
            Tell us what you need to achieve. Our team will bring the engineering, assets and accountability to move it forward.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#00a6d6] text-[#00104b] text-[14px] font-medium rounded-full hover:bg-[#35c4eb] transition-all hover:-translate-y-0.5"
            >
              Start a conversation <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-3 px-8 py-4 border-2 border-white/40 text-white text-[14px] font-medium rounded-full hover:bg-white/10 transition-all"
            >
              Explore services
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
