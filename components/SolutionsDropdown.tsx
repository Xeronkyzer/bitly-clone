'use client';

import { useRef, useState } from 'react';
import {
  Store,
  Coffee,
  Laptop,
  Shield,
  Briefcase,
  ShoppingCart,
  Tv,
  Heart,
  DollarSign,
  GraduationCap,
  Code,
  Megaphone,
  Users,
  Building,
  CheckCircle,
  MessageSquare,
  Package,
  Radio,
  Lightbulb,
  Share2,
  ChevronDown,
} from 'lucide-react';

const industries = [
  { icon: <Store size={18} />, label: 'Retail' },
  { icon: <Coffee size={18} />, label: 'Hospitality' },
  { icon: <Laptop size={18} />, label: 'Technology Software & Hardware' },
  { icon: <Shield size={18} />, label: 'Insurance' },
  { icon: <Briefcase size={18} />, label: 'Professional Services' },
  { icon: <ShoppingCart size={18} />, label: 'Consumer Packaged Goods' },
  { icon: <Tv size={18} />, label: 'Media & Entertainment' },
  { icon: <Heart size={18} />, label: 'Healthcare' },
  { icon: <DollarSign size={18} />, label: 'Financial Services' },
  { icon: <GraduationCap size={18} />, label: 'Education' },
];

const teams = [
  { icon: <Code size={18} />, label: 'Developers' },
  { icon: <Megaphone size={18} />, label: 'Marketing' },
  { icon: <Users size={18} />, label: 'Customer Service' },
];

const business = [
  { icon: <Store size={18} />, label: 'Small Business' },
  { icon: <Building size={18} />, label: 'Midmarket' },
  { icon: <Building size={18} />, label: 'Enterprise' },
];

const useCases = [
  { icon: <CheckCircle size={18} />, label: 'Order Confirmation' },
  { icon: <MessageSquare size={18} />, label: 'Surveys and Feedback' },
  { icon: <Package size={18} />, label: 'Product Packaging' },
  { icon: <Radio size={18} />, label: 'Print Advertising' },
  { icon: <Lightbulb size={18} />, label: 'Digital Advertising' },
  { icon: <Share2 size={18} />, label: 'Content Sharing' },
];

export default function SolutionsDropdown({ scrolled }: { scrolled: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setOpen(false);
    }, 150);
  };

  const textColor = scrolled
    ? 'text-gray-700 hover:text-bitly-orange'
    : 'text-white hover:text-bitly-orange';

  return (
    <div
      className="relative"
      ref={ref}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        className={`flex items-center space-x-1 transition-colors font-medium ${textColor}`}
        aria-expanded={open}
        aria-haspopup="true"
      >
        <span>Solutions</span>
        <ChevronDown 
          size={16} 
          className={`transition-transform duration-200 ${open ? 'rotate-180' : 'rotate-0'}`}
        />
      </button>
      
      {open && (
        <>
          {/* Invisible bridge to prevent dropdown from closing */}
          <div className="absolute left-0 right-0 h-2 top-full" />
          
          <div
            className="absolute left-0 mt-2 w-[820px] z-50 bg-white text-gray-900 border border-gray-200 rounded-xl shadow-2xl flex"
            style={{ top: 'calc(100% + 8px)' }}
          >
            {/* Left Column: By Industry, By Team, By Business */}
            <div className="w-[58%] py-6 px-8 border-r border-gray-200">
              {/* BY INDUSTRY */}
              <div className="mb-8">
                <div className="font-bold text-xs tracking-widest text-gray-500 mb-4">
                  BY INDUSTRY
                </div>
                <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                  {industries.map((item, idx) => (
                    <a
                      key={idx}
                      href="#"
                      className="flex items-center gap-2 text-gray-900 hover:text-bitly-orange transition-colors text-sm font-medium"
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* BY TEAM */}
              <div className="mb-8">
                <div className="font-bold text-xs tracking-widest text-gray-500 mb-4">
                  BY TEAM
                </div>
                <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                  {teams.map((item, idx) => (
                    <a
                      key={idx}
                      href="#"
                      className="flex items-center gap-2 text-gray-900 hover:text-bitly-orange transition-colors text-sm font-medium"
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* BY BUSINESS */}
              <div>
                <div className="font-bold text-xs tracking-widest text-gray-500 mb-4">
                  BY BUSINESS
                </div>
                <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                  {business.map((item, idx) => (
                    <a
                      key={idx}
                      href="#"
                      className="flex items-center gap-2 text-gray-900 hover:text-bitly-orange transition-colors text-sm font-medium"
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Use Cases */}
            <div className="w-[42%] py-6 px-7">
              <div className="font-bold text-xs tracking-widest text-gray-500 mb-4">
                USE CASES
              </div>
              <div className="space-y-3">
                {useCases.map((item, idx) => (
                  <a
                    key={idx}
                    href="#"
                    className="flex items-center gap-3 text-gray-900 hover:text-bitly-orange transition-colors text-sm font-medium"
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
