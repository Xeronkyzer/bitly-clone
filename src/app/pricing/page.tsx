'use client';

import Pricing from '@/components/Pricing';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export default function PricingPage() {
  return (
    <main className="min-h-screen">
      {/* Static Navbar with all items */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="text-3xl font-bold text-[#ee6c4d]">
              bitly
            </Link>

            {/* Navigation Links */}
            <div className="hidden lg:flex items-center gap-8">
              <button className="flex items-center gap-1 text-gray-700 hover:text-[#ee6c4d] font-medium">
                Platform <ChevronDown size={16} />
              </button>
              <button className="flex items-center gap-1 text-gray-700 hover:text-[#ee6c4d] font-medium">
                Solutions <ChevronDown size={16} />
              </button>
              <Link href="/pricing" className="text-gray-700 hover:text-[#ee6c4d] font-medium">
                Pricing
              </Link>
              <button className="flex items-center gap-1 text-gray-700 hover:text-[#ee6c4d] font-medium">
                Resources <ChevronDown size={16} />
              </button>
            </div>

            {/* Right side buttons */}
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-1 text-gray-700 hover:text-[#ee6c4d] font-medium">
                EN <ChevronDown size={16} />
              </button>
              <Link href="/login" className="text-gray-700 hover:text-[#ee6c4d] font-medium">
                Log in
              </Link>
              <Link href="/signup" className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Sign up Free
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}
