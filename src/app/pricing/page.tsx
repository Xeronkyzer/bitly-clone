'use client';

import Pricing from '@/components/Pricing';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { ChevronDown, Globe } from 'lucide-react';
import PlatformDropdown from '@/components/PlatformDropdown';
import SolutionsDropdown from '@/components/SolutionsDropdown';
import ResourcesDropdown from '@/components/ResourcesDropdown';

export default function PricingPage() {
  // On pricing page we always treat navbar as "scrolled" (solid white, dark text)
  const scrolled = true;

  return (
    <main className="min-h-screen bg-white">
      {/* Static white navbar, no transparency */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="text-3xl font-bold text-[#ee6c4d]">
              bitly
            </Link>

            {/* Desktop Navigation with working dropdowns */}
            <div className="hidden lg:flex items-center gap-8">
              <PlatformDropdown scrolled={scrolled} />
              <SolutionsDropdown scrolled={scrolled} />
              <Link
                href="/pricing"
                className="text-gray-700 hover:text-[#ee6c4d] font-medium"
              >
                Pricing
              </Link>
              <ResourcesDropdown scrolled={scrolled} />
            </div>

            {/* Right side buttons */}
            <div className="hidden lg:flex items-center gap-4">
              <button className="flex items-center gap-1 text-gray-700 hover:text-[#ee6c4d] font-medium">
                <Globe size={18} />
                <span>EN</span>
                <ChevronDown size={16} />
              </button>
              <Link
                href="/login"
                className="text-gray-700 hover:text-[#ee6c4d] font-medium"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Sign up Free
              </Link>
            </div>

            {/* Mobile: simple, no dropdown hover needed */}
            <div className="lg:hidden flex items-center gap-3">
              <Link
                href="/login"
                className="text-gray-700 hover:text-[#ee6c4d] text-sm font-medium"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
              >
                Sign up
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Page content */}
      <div className="pt-4">
        <Pricing />
        <CTA />
        <Footer />
      </div>
    </main>
  );
}
