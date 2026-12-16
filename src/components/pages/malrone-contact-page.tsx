'use client';

import { useState } from 'react';
import { ArrowRight, Mail, Phone, MapPin, Clock, ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { contactAPI } from '@/services/contact.api';

export default function MalroneContactPage() {
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    phone: '', 
    service: '',
    message: '' 
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await contactAPI.submitContact({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: formData.service || 'General Inquiry',
        message: formData.message
      });
      if (response.success) {
        setSuccess(true);
        setFormData({ name: '', email: '', phone: '', service: '', message: '' });
        setTimeout(() => setSuccess(false), 5000);
      }
    } catch (err) {
      setError('Failed to send. Please email us directly at info@malrone.com.ng');
    } finally {
      setLoading(false);
    }
  };

  const services = [
    'Civil & Building Construction',
    'Mechanical & Electrical',
    'Water & Sewage Treatment',
    'Structural Fabrication',
    'Scaffolding Services',
    'Marine Vessels & Houseboats',
    'Heavy Equipment Leasing',
  ];

  const faqs = [
    {
      question: 'How long does a typical project take?',
      answer: 'Project timelines vary by scope and complexity. Civil and building construction projects typically range from 3-12 months, while equipment leasing can be arranged within days. We provide detailed schedules after the initial site assessment and scope review.',
    },
    {
      question: 'Do you work outside Port Harcourt and Lagos?',
      answer: 'Yes. While our offices are in Port Harcourt and Lagos, we deploy project teams across Sub-Saharan Africa for projects that fit our scope and capability mix.',
    },
    {
      question: 'Can you handle integrated EPC contracts?',
      answer: 'Absolutely. One of our core strengths is delivering integrated EPC (Engineering, Procurement, Construction) contracts under a single accountable team, reducing handoffs and improving project delivery.',
    },
    {
      question: 'What industries do you serve?',
      answer: 'We serve oil & gas, industrial manufacturing, infrastructure development, marine operations, and heavy construction sectors across Sub-Saharan Africa.',
    },
    {
      question: 'Do you provide post-project support?',
      answer: 'Yes. We document every installation and project, and offer ongoing maintenance, support, and system upgrades as needed.',
    },
  ];

  return (
    <div className="font-['Lexend'] bg-white">
      {/* Hero Section */}
      <section className="px-3 pt-6 md:px-4 md:pt-6">
        <div className="relative min-h-[500px] overflow-hidden rounded-[28px] bg-[#03106d] text-white md:rounded-[36px]">
          <Image
            src="/assets/malrone-office.webp"
            alt="Contact Malrone"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#010a3afa] via-[#03106de0] to-[#03106d38]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020a36b8] to-transparent" />
          <div className="absolute inset-0 opacity-20 bg-[linear-gradient(#ffffff29_1px,transparent_1px),linear-gradient(90deg,#ffffff29_1px,transparent_1px)] bg-[length:84px_84px]" />
          
          <div className="relative z-[2] malrone-section py-28">
            <p className="flex items-center gap-[14px] text-[#d6e5f1] text-[11px] font-semibold tracking-[0.17em] uppercase">
              <span className="w-[30px] h-[2px] bg-[#00a6d6]" />
              Start here
            </p>
            <h1 className="max-w-[900px] mt-7 text-[clamp(48px,6vw,78px)] font-semibold tracking-[-0.05em] leading-[1.1]">
              A short conversation
              <br />
              <span className="text-transparent" style={{ WebkitTextStroke: '1.5px #ffffffc7' }}>
                is enough to begin.
              </span>
            </h1>
            <p className="max-w-[640px] mt-6 text-[#d2d9e6] text-[18px] leading-[1.75]">
              Share your location, the systems you need and any timeline you have in mind. If you already have drawings or specifications, even better.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info + Form Section */}
      <section className="malrone-section py-[112px] max-md:py-[90px]">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-16 max-lg:gap-12">
          {/* Contact Info */}
          <div>
            <div className="grid gap-6 mb-8">
              {/* Phone */}
              <div className="flex items-start gap-4 p-5 bg-[#f2f5f9] rounded-xl">
                <div className="w-12 h-12 rounded-full bg-[#00a6d6]/10 grid place-items-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-[#00a6d6]" />
                </div>
                <div>
                  <h3 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#6b7586] mb-1">Phone</h3>
                  <a href="tel:+2347033578650" className="text-[#03106d] text-[16px] font-medium hover:text-[#00a6d6] transition-colors">
                    +234 703 357 8650
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 p-5 bg-[#f2f5f9] rounded-xl">
                <div className="w-12 h-12 rounded-full bg-[#00a6d6]/10 grid place-items-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-[#00a6d6]" />
                </div>
                <div>
                  <h3 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#6b7586] mb-1">Email</h3>
                  <a href="mailto:info@malrone.com.ng" className="text-[#03106d] text-[16px] font-medium hover:text-[#00a6d6] transition-colors">
                    info@malrone.com.ng
                  </a>
                </div>
              </div>

              {/* Office */}
              <div className="flex items-start gap-4 p-5 bg-[#f2f5f9] rounded-xl">
                <div className="w-12 h-12 rounded-full bg-[#00a6d6]/10 grid place-items-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-[#00a6d6]" />
                </div>
                <div>
                  <h3 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#6b7586] mb-1">Office</h3>
                  <p className="text-[#03106d] text-[15px] leading-[1.6]">
                    #202, G.U. Ake Road, Eligbolo, Eliozu, Port Harcourt, Rivers State, Nigeria
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4 p-5 bg-[#f2f5f9] rounded-xl">
                <div className="w-12 h-12 rounded-full bg-[#00a6d6]/10 grid place-items-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-[#00a6d6]" />
                </div>
                <div>
                  <h3 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#6b7586] mb-1">Hours</h3>
                  <p className="text-[#03106d] text-[15px]">
                    Monday – Friday, 8:00 – 17:00
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            {success && (
              <div className="mb-6 p-4 bg-green-50 border-2 border-green-200 rounded-xl text-green-800 text-[14px]">
                ✓ Message sent successfully! We'll be in touch soon.
              </div>
            )}

            {error && (
              <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-xl text-red-800 text-[14px]">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-[12px] font-semibold text-[#03106d] mb-2 tracking-wide">Name</label>
                <input 
                  type="text" 
                  name="name" 
                  required 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3.5 border-2 border-[#d5dee9] rounded-xl focus:border-[#00a6d6] focus:outline-none text-[15px] transition-colors"
                />
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#03106d] mb-2 tracking-wide">Email</label>
                <input 
                  type="email" 
                  name="email" 
                  required 
                  value={formData.email} 
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3.5 border-2 border-[#d5dee9] rounded-xl focus:border-[#00a6d6] focus:outline-none text-[15px] transition-colors"
                />
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#03106d] mb-2 tracking-wide">Phone</label>
                <input 
                  type="tel" 
                  name="phone" 
                  value={formData.phone} 
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-3.5 border-2 border-[#d5dee9] rounded-xl focus:border-[#00a6d6] focus:outline-none text-[15px] transition-colors"
                />
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#03106d] mb-2 tracking-wide">Service of interest</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                  className="w-full px-4 py-3.5 border-2 border-[#d5dee9] rounded-xl focus:border-[#00a6d6] focus:outline-none text-[15px] transition-colors appearance-none bg-white"
                  style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%236b7586' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`, backgroundPosition: 'right 0.75rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.5em 1.5em' }}
                >
                  <option value="">Select a service</option>
                  {services.map((service) => (
                    <option key={service} value={service}>{service}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#03106d] mb-2 tracking-wide">Project details</label>
                <textarea 
                  name="message" 
                  required 
                  rows={5} 
                  value={formData.message} 
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-4 py-3.5 border-2 border-[#d5dee9] rounded-xl focus:border-[#00a6d6] focus:outline-none resize-none text-[15px] transition-colors"
                />
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 text-[14px] font-semibold bg-[#00a6d6] text-white hover:bg-[#0395c1] transition-all rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Sending...' : 'Send enquiry'} <ArrowRight className="w-5 h-5" />
              </button>

              <p className="text-[12px] text-[#6b7586] mt-3">
                We use your details only to respond to this enquiry.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Visit Office Section */}
      <section className="bg-[#f2f5f9] py-[112px] max-md:py-[90px]">
        <div className="malrone-section">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-[clamp(32px,4vw,48px)] font-semibold text-[#03106d] tracking-[-0.05em] mb-3">
                Visit the office
              </h2>
              <p className="text-[#6b7586] text-[16px] mb-2">Find us in Port Harcourt.</p>
              <p className="text-[#03106d] text-[15px] leading-[1.8] mb-6">
                #202, G.U. Ake Road, Eligbolo, Eliozu, Port Harcourt, Rivers State, Nigeria
              </p>
              <a
                href="https://maps.google.com/?q=G.U.+Ake+Road+Eligbolo+Eliozu+Port+Harcourt"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#00a6d6] text-[14px] font-semibold hover:gap-3 transition-all"
              >
                Get directions <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Map Placeholder */}
            <div className="relative h-[400px] rounded-2xl overflow-hidden bg-[#d5dee9]">
              <Image
                src="/assets/malrone-office.webp"
                alt="Malrone office location"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="malrone-section py-[112px] max-md:py-[90px]">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h2 className="text-[clamp(32px,4vw,48px)] font-semibold text-[#03106d] tracking-[-0.05em] mb-3">
              FAQ
            </h2>
            <p className="text-[#6b7586] text-[16px]">
              Questions, answered.
            </p>
            <p className="text-[#6b7586] text-[14px] mt-2">
              If your question is not here, send it through the form and we will reply directly.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border-2 border-[#d5dee9] rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-[#f9fafb] transition-colors"
                >
                  <span className="text-[#03106d] text-[17px] font-medium pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown 
                    className={`w-5 h-5 text-[#00a6d6] flex-shrink-0 transition-transform ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6 text-[#596579] text-[15px] leading-[1.8]">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
