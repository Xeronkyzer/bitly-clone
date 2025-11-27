'use client';

import { useRef, useState } from 'react';
import {
  BookOpen,
  FileText,
  Video,
  Headphones,
  HelpCircle,
  Users,
  Code,
  Globe,
  Award,
  Briefcase,
  TrendingUp,
  ShieldCheck,
  ChevronDown,
  ExternalLink,
} from 'lucide-react';

const learn = [
  { icon: <BookOpen size={18} />, label: 'Blog', desc: 'Tips, best practices and more' },
  { icon: <FileText size={18} />, label: 'Resource Library', desc: 'Ebooks, reports and guides' },
  { icon: <Video size={18} />, label: 'Webinars & Events', desc: 'Live and on-demand sessions' },
  { icon: <Headphones size={18} />, label: 'Podcast', desc: 'Marketing and business insights' },
];

const support = [
  { icon: <HelpCircle size={18} />, label: 'Help Center', desc: 'Get answers to your questions' },
  { icon: <Users size={18} />, label: 'Community', desc: 'Connect with other users' },
  { icon: <Code size={18} />, label: 'Developers', desc: 'API documentation and tools' },
  { icon: <Globe size={18} />, label: 'System Status', desc: 'Check platform status' },
];

const company = [
  { icon: <Briefcase size={18} />, label: 'About Us' },
  { icon: <TrendingUp size={18} />, label: 'Careers' },
  { icon: <Award size={18} />, label: 'Partners' },
  { icon: <ShieldCheck size={18} />, label: 'Trust Center' },
];

export default function ResourcesDropdown({ scrolled }: { scrolled: boolean }) {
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
        <span>Resources</span>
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
            className="absolute left-0 mt-2 w-[720px] z-50 bg-white text-gray-900 border border-gray-200 rounded-xl shadow-2xl"
            style={{ top: 'calc(100% + 8px)' }}
          >
            <div className="py-6 px-8">
              <div className="grid grid-cols-3 gap-8">
                {/* LEARN Column */}
                <div>
                  <div className="font-bold text-xs tracking-widest text-gray-500 mb-4">
                    LEARN
                  </div>
                  <div className="space-y-4">
                    {learn.map((item, idx) => (
                      <a
                        key={idx}
                        href="#"
                        className="flex items-start gap-3 group"
                      >
                        <div className="text-gray-900 group-hover:text-bitly-orange transition-colors">
                          {item.icon}
                        </div>
                        <div>
                          <div className="font-bold text-sm text-gray-900 group-hover:text-bitly-orange transition-colors">
                            {item.label}
                          </div>
                          <div className="text-xs text-gray-500">{item.desc}</div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>

                {/* SUPPORT Column */}
                <div>
                  <div className="font-bold text-xs tracking-widest text-gray-500 mb-4">
                    SUPPORT
                  </div>
                  <div className="space-y-4">
                    {support.map((item, idx) => (
                      <a
                        key={idx}
                        href="#"
                        className="flex items-start gap-3 group"
                      >
                        <div className="text-gray-900 group-hover:text-bitly-orange transition-colors">
                          {item.icon}
                        </div>
                        <div>
                          <div className="font-bold text-sm text-gray-900 group-hover:text-bitly-orange transition-colors">
                            {item.label}
                          </div>
                          <div className="text-xs text-gray-500">{item.desc}</div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>

                {/* COMPANY Column */}
                <div>
                  <div className="font-bold text-xs tracking-widest text-gray-500 mb-4">
                    COMPANY
                  </div>
                  <div className="space-y-4">
                    {company.map((item, idx) => (
                      <a
                        key={idx}
                        href="#"
                        className="flex items-center gap-3 text-gray-900 hover:text-bitly-orange transition-colors text-sm font-medium group"
                      >
                        <div className="group-hover:text-bitly-orange transition-colors">
                          {item.icon}
                        </div>
                        <span>{item.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Links */}
              <div className="mt-6 pt-6 border-t border-gray-200 flex gap-6">
                <a
                  href="#"
                  className="text-sm font-medium text-blue-800 hover:underline flex items-center gap-1"
                >
                  API & Documentation <ExternalLink size={14} />
                </a>
                <a
                  href="#"
                  className="text-sm font-medium text-blue-800 hover:underline flex items-center gap-1"
                >
                  Partners Program <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
