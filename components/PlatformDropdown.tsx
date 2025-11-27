'use client';

import { useRef, useState, useEffect } from 'react';
import {
  Link2,
  QrCode,
  BarChart3,
  Barcode,
  FileText,
  PanelLeft,
  ShieldCheck,
  ExternalLink,
  ChevronDown,
} from 'lucide-react';

const products = [
  {
    icon: <Link2 size={20} className="text-[#222]"/>,
    title: "URL Shortener",
    desc: "Customize, share and track links"
  },
  {
    icon: <QrCode size={20} className="text-[#222]"/>,
    title: "QR Code Generator",
    desc: "Dynamic solutions to fit every business need"
  },
  {
    icon: <Barcode size={20} className="text-[#222]"/>,
    title: "2D Barcodes",
    desc: "Add a GS1 Digital Link to QR Codes designed for packaging"
  },
  {
    icon: <BarChart3 size={20} className="text-[#222]"/>,
    title: "Analytics",
    desc: "A central place to track and analyze performance"
  },
  {
    icon: <FileText size={20} className="text-[#222]"/>,
    title: "Pages",
    desc: "Mobile-friendly, no-code landing pages"
  },
];

const features = [
  {
    icon: <PanelLeft size={20} className="text-[#222]" />,
    title: "Link-in-bio",
    desc: "Curate and track links and content for social media profiles"
  },
  {
    icon: <Link2 size={20} className="text-[#222]" />,
    title: "Branded Links",
    desc: "Customize links with your brand's URL"
  }
];

const integrations = [
  { img: "https://cdn.worldvectorlogo.com/logos/hubspot.svg", title: "Bitly HubSpot Connector" },
  { img: "https://cdn.worldvectorlogo.com/logos/canva-1.svg", title: "Bitly + Canva Integration" },
];

export default function PlatformDropdown({ scrolled }: { scrolled: boolean }) {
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

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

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
        <span>Platform</span>
        <ChevronDown 
          size={16} 
          className={`transition-transform duration-200 ${open ? 'rotate-180' : 'rotate-0'}`}
        />
      </button>
      
      {open && (
        <>
          <div className="absolute left-0 right-0 h-2 top-full" />
          
          <div 
            className="fixed left-1/2 -translate-x-1/2 mt-2 w-[820px] max-w-[90vw] z-[100] bg-[#fbf8f2] text-gray-900 border border-gray-200 rounded-xl shadow-2xl flex"
            style={{ top: '5rem' }}
          >
            <div className="w-[58%] py-6 px-8 border-r border-[#e3e2de]">
              <div>
                <div className="font-bold text-xs tracking-widest text-gray-500 mb-3">PRODUCTS</div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-5 mb-8">
                  {products.map((p, idx) => (
                    <div key={idx} className="flex items-start gap-3 mb-1">
                      <div className="bg-[#ece9dc] rounded-lg p-2">{p.icon}</div>
                      <div>
                        <div className="font-bold text-[15px] leading-tight">{p.title}</div>
                        <div className="text-sm text-gray-500">{p.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="font-bold text-xs tracking-widest text-gray-500 mb-3">FEATURES</div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  {features.map((f, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="bg-[#ece9dc] rounded-lg p-2">{f.icon}</div>
                      <div>
                        <div className="font-bold text-[15px] leading-tight">{f.title}</div>
                        <div className="text-sm text-gray-500">{f.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="w-[42%] py-6 px-7">
              <div>
                <div className="font-bold text-xs tracking-widest text-gray-500 mb-3">INTEGRATIONS</div>
                <div className="flex gap-4 mb-4">
                  {integrations.map((i, idx) => (
                    <div key={idx} className="flex flex-col items-center bg-white border border-gray-200 rounded-lg py-3 px-6 shadow">
                      <img src={i.img} alt={i.title} className="w-9 h-9 mb-2" />
                      <div className="text-xs text-gray-800 font-medium text-center">{i.title}</div>
                    </div>
                  ))}
                </div>
                <a
                  href="#"
                  className="font-bold text-blue-800 text-sm flex items-center gap-1 hover:underline mb-8"
                >
                  See all integrations <ExternalLink size={16} />
                </a>
              </div>
              <div>
                <div className="font-bold text-xs tracking-widest text-gray-500 mb-3">DISCOVER MORE</div>
                <a href="#" className="flex gap-1 items-center text-gray-800 font-medium text-sm mb-2 hover:underline">
                  API &amp; Documentation <ExternalLink size={16} />
                </a>
                <a href="#" className="flex gap-1 items-center text-gray-800 font-medium text-sm hover:underline">
                  Trust Center <ShieldCheck size={16} />
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
