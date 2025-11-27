'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Menu, X, ChevronDown, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';
import PlatformDropdown from './PlatformDropdown';
import SolutionsDropdown from './SolutionsDropdown';
import ResourcesDropdown from './ResourcesDropdown';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const transparentPages = ['/', '/about'];
  const shouldBeTransparent = transparentPages.includes(pathname) && !scrolled;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 w-full z-[200] transition-all duration-300 ${
        shouldBeTransparent
          ? 'bg-transparent'
          : 'bg-white shadow-md'
      }`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-20">
            <Logo scrolled={!shouldBeTransparent} />

            <div className="hidden lg:flex items-center space-x-8">
              <PlatformDropdown scrolled={!shouldBeTransparent} />
              <SolutionsDropdown scrolled={!shouldBeTransparent} />
              <NavLink title="Pricing" href="/pricing" scrolled={!shouldBeTransparent} />
              <ResourcesDropdown scrolled={!shouldBeTransparent} />
            </div>

            <div className="hidden lg:flex items-center space-x-6">
              <button className={`flex items-center space-x-1 transition-colors ${
                shouldBeTransparent ? 'text-white hover:text-bitly-orange' : 'text-gray-700 hover:text-bitly-orange'
              }`}>
                <Globe size={20} />
                <span className="text-sm font-medium">EN</span>
                <ChevronDown size={16} />
              </button>
              <Link
                href="/login"
                className={`transition-colors font-medium ${
                  shouldBeTransparent ? 'text-white hover:text-bitly-orange' : 'text-gray-700 hover:text-bitly-orange'
                }`}
              >
                Log in
              </Link>
              <Link
                href="/quote"
                className={`border-2 px-5 py-2.5 rounded transition-all font-medium ${
                  shouldBeTransparent
                    ? 'text-white border-white hover:bg-white hover:text-bitly-navy'
                    : 'text-blue-600 border-blue-600 hover:bg-blue-50'
                }`}
              >
                Get a Quote
              </Link>
              <Link
                href="/signup"
                className={`px-5 py-2.5 rounded transition-all font-medium ${
                  shouldBeTransparent
                    ? 'bg-white text-bitly-navy hover:bg-gray-100'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                Sign up Free
              </Link>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-2 ${shouldBeTransparent ? 'text-white' : 'text-gray-700'}`}
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-200"
            >
              <div className="px-6 py-6 space-y-4">
                <Link href="/platform" className="block py-2 text-gray-700" onClick={() => setMobileMenuOpen(false)}>Platform</Link>
                <Link href="/solutions" className="block py-2 text-gray-700" onClick={() => setMobileMenuOpen(false)}>Solutions</Link>
                <Link href="/pricing" className="block py-2 text-gray-700" onClick={() => setMobileMenuOpen(false)}>Pricing</Link>
                <Link href="/resources" className="block py-2 text-gray-700" onClick={() => setMobileMenuOpen(false)}>Resources</Link>
                <Link href="/login" className="block py-2 text-gray-700 border-t border-gray-200 pt-4" onClick={() => setMobileMenuOpen(false)}>Log in</Link>
                <Link href="/signup" className="block py-3 px-4 bg-blue-600 text-white rounded text-center font-medium" onClick={() => setMobileMenuOpen(false)}>
                  Sign up Free
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}

function NavLink({ title, href, scrolled }: {
  title: string;
  href?: string;
  scrolled: boolean;
}) {
  const textColor = scrolled
    ? 'text-gray-700 hover:text-bitly-orange'
    : 'text-white hover:text-bitly-orange';

  return (
    <Link href={href || '#'} className={`transition-colors font-medium ${textColor}`}>
      {title}
    </Link>
  );
}
