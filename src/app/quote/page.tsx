'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Globe } from 'lucide-react';
import PlatformDropdown from '@/components/PlatformDropdown';
import SolutionsDropdown from '@/components/SolutionsDropdown';
import ResourcesDropdown from '@/components/ResourcesDropdown';

type FormState = {
  firstName: string;
  lastName: string;
  company: string;
  businessEmail: string;
  phone: string;
  jobTitle: string;
  companySize: string;
  primaryUseCase: string;
  country: string;
};

const initialForm: FormState = {
  firstName: '',
  lastName: '',
  company: '',
  businessEmail: '',
  phone: '',
  jobTitle: '',
  companySize: '',
  primaryUseCase: '',
  country: '',
};

export default function QuotePage() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // On quote page, navbar is always on white background, so treat as "scrolled"
  const scrolled = true;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg('');
    setErrorMsg('');

    const required: (keyof FormState)[] = [
      'firstName',
      'lastName',
      'company',
      'businessEmail',
      'phone',
      'jobTitle',
      'companySize',
      'primaryUseCase',
      'country',
    ];
    const missing = required.filter(k => !form[k].trim());
    if (missing.length) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    setSubmitting(true);
    try {
      await new Promise(res => setTimeout(res, 1000));
      setSuccessMsg('Thanks! Your request has been submitted.');
      setForm(initialForm);
    } catch {
      setErrorMsg('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* NAVBAR with working hover dropdowns */}
      <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link href="/" className="text-3xl font-bold text-[#ee6c4d]">
            bitly
          </Link>

          <div className="hidden items-center gap-8 lg:flex">
            <PlatformDropdown scrolled={scrolled} />
            <SolutionsDropdown scrolled={scrolled} />
            <Link
              href="/pricing"
              className="text-sm font-medium text-gray-700 hover:text-[#ee6c4d]"
            >
              Pricing
            </Link>
            <ResourcesDropdown scrolled={scrolled} />
          </div>

          <div className="hidden items-center gap-4 lg:flex">
            <button className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-[#ee6c4d]">
              <Globe size={18} />
              EN <ChevronDown size={16} />
            </button>
            <Link
              href="/login"
              className="text-sm font-medium text-gray-700 hover:text-[#ee6c4d]"
            >
              Log in
            </Link>
            <Link
              href="/quote"
              className="rounded-lg border-2 border-blue-600 px-4 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50"
            >
              Get a Quote
            </Link>
            <Link
              href="/signup"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Sign up Free
            </Link>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <Link
              href="/login"
              className="text-sm font-medium text-gray-700 hover:text-[#ee6c4d]"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
            >
              Sign up
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO + FORM SECTION */}
      <section className="relative overflow-hidden bg-[#fefaf4] pb-20 pt-12 md:pt-16">
        <div className="pointer-events-none absolute inset-0">
          <img
            src="https://mkt-static.bitly.com/static/1763763405/pages/wp-content/uploads/2024/04/stars-effects.svg"
            alt=""
            className="h-full w-full object-cover opacity-60"
          />
        </div>

        <div className="relative mx-auto max-w-5xl px-4 md:px-6">
          <div className="mb-10 text-center md:mb-12">
            <h1 className="mb-3 text-3xl font-extrabold text-[#1b2840] md:text-4xl">
              Discover the Bitly solution that’s right for you
            </h1>
            <p className="mx-auto max-w-2xl text-sm text-[#1b2840] md:text-base">
              Bitly helps you build and protect your brand so you can leverage it
              across your communication channels to drive better results.
            </p>
          </div>

          <div className="relative mx-auto max-w-xl">
            <div className="pointer-events-none absolute -left-16 -top-16 hidden h-28 w-28 md:block">
              <img
                src="https://mkt-static.bitly.com/static/1763763405/pages/wp-content/uploads/2019/12/form-background.png"
                alt=""
                className="h-full w-full object-contain"
              />
            </div>

            <div className="relative rounded-xl border border-gray-200 bg-white px-6 py-7 shadow-xl md:px-8 md:py-8">
              <h2 className="mb-6 text-center text-xl font-bold text-[#1b2840] md:text-2xl">
                Let&apos;s get in touch
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-gray-700">
                      First Name*
                    </label>
                    <input
                      name="firstName"
                      value={form.firstName}
                      onChange={handleChange}
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-gray-700">
                      Last Name*
                    </label>
                    <input
                      name="lastName"
                      value={form.lastName}
                      onChange={handleChange}
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-gray-700">
                    Company Name*
                  </label>
                  <input
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-gray-700">
                    Business Email Address*
                  </label>
                  <input
                    type="email"
                    name="businessEmail"
                    value={form.businessEmail}
                    onChange={handleChange}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-gray-700">
                    Phone Number*
                  </label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-gray-700">
                    Job Title*
                  </label>
                  <input
                    name="jobTitle"
                    value={form.jobTitle}
                    onChange={handleChange}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-gray-700">
                      Company Size*
                    </label>
                    <select
                      name="companySize"
                      value={form.companySize}
                      onChange={handleChange}
                      className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Please Select</option>
                      <option value="1-10">1–10</option>
                      <option value="11-50">11–50</option>
                      <option value="51-200">51–200</option>
                      <option value="201-1000">201–1,000</option>
                      <option value="1000+">1,000+</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-gray-700">
                      Primary Use Case*
                    </label>
                    <select
                      name="primaryUseCase"
                      value={form.primaryUseCase}
                      onChange={handleChange}
                      className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Please Select</option>
                      <option value="marketing">Marketing campaigns</option>
                      <option value="sms">SMS / messaging</option>
                      <option value="packaging">Packaging</option>
                      <option value="internal">Internal communications</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-gray-700">
                    Country*
                  </label>
                  <select
                    name="country"
                    value={form.country}
                    onChange={handleChange}
                    className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Please Select</option>
                    <option value="India">India</option>
                    <option value="United States">United States</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Canada">Canada</option>
                    <option value="Australia">Australia</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <p className="text-[10px] leading-snug text-gray-500">
                  Bitly needs the contact information you provide to us to
                  contact you about our products and services. You may
                  unsubscribe from these communications at any time. For
                  information on how to unsubscribe, as well as our privacy
                  practices and our commitment to protecting your privacy,
                  please review our Privacy Policy.
                </p>

                {errorMsg && (
                  <div className="text-xs font-semibold text-red-600">
                    {errorMsg}
                  </div>
                )}
                {successMsg && (
                  <div className="text-xs font-semibold text-green-600">
                    {successMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 w-full rounded-md bg-[#2953ff] py-2.5 text-sm font-semibold text-white transition hover:bg-[#1f3fcc] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? 'Submitting...' : 'Submit'}
                </button>
              </form>
            </div>
          </div>

          <div className="mt-12 text-center">
            <h3 className="mb-3 text-xl font-bold text-[#1b2840]">
              Bitly is trusted by the world’s most pioneering brands.
            </h3>
            <p className="mx-auto mb-6 max-w-xl text-sm text-gray-700">
              From global enterprises to fast-growing startups, teams rely on
              Bitly to manage links, QR Codes, and analytics across every
              channel.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <img
                src="https://mkt-static.bitly.com/static/1763763405/pages/wp-content/uploads/2019/03/recognizable-brands-nytimes.svg"
                alt="New York Times"
                className="h-10 w-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#101c3d] py-16 text-white">
        <div className="mx-auto max-w-5xl px-4 text-center md:px-6">
          <h2 className="mb-4 text-2xl font-extrabold md:text-3xl">
            More than a link shortener
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-sm md:text-base">
            Knowing how your clicks and scans are performing should be as easy as
            making them. Track, analyze, and optimize all your connections in one
            place.
          </p>
          <Link
            href="/pricing"
            className="inline-block rounded-full bg-white px-6 py-2 text-sm font-semibold text-[#101c3d] hover:bg-gray-100"
          >
            Get started for free
          </Link>

          <div className="mt-10 rounded-2xl border border-[#1f2d55] bg-[#0c1530] p-3 shadow-xl">
            <img
              src="https://mkt-static.bitly.com/static/1763763405/pages/wp-content/uploads/2024/04/footer-img_desktop@2x-1536x605.png"
              alt="Connections Platform preview"
              className="h-auto w-full rounded-xl"
            />
          </div>
        </div>
      </section>

      <footer className="bg-[#071026] py-12 text-sm text-gray-300">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="grid gap-8 md:grid-cols-5">
            <div>
              <h4 className="mb-3 text-xs font-bold uppercase text-gray-400">
                Why Bitly?
              </h4>
              <ul className="space-y-1">
                <li>Integrations &amp; API</li>
                <li>Enterprise Class</li>
                <li>Pricing</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 text-xs font-bold uppercase text-gray-400">
                Products
              </h4>
              <ul className="space-y-1">
                <li>URL Shortener</li>
                <li>QR Code Generator</li>
                <li>Analytics</li>
                <li>Pages</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 text-xs font-bold uppercase text-gray-400">
                Solutions
              </h4>
              <ul className="space-y-1">
                <li>Retail</li>
                <li>Hospitality</li>
                <li>Technology</li>
                <li>Education</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 text-xs font-bold uppercase text-gray-400">
                Resources
              </h4>
              <ul className="space-y-1">
                <li>Blog</li>
                <li>Guides &amp; eBooks</li>
                <li>Help Center</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 text-xs font-bold uppercase text-gray-400">
                Company
              </h4>
              <ul className="space-y-1">
                <li>About</li>
                <li>Careers</li>
                <li>Contact</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#1a2340] pt-6">
            <span className="text-xs text-gray-500">
              © {new Date().getFullYear()} Bitly Clone. All rights reserved.
            </span>
            <span className="text-xl font-bold text-[#ee6c4d]">bitly</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
