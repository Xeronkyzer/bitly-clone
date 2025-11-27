'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link2, QrCode, ArrowRight, CheckCircle } from 'lucide-react';

const cardVariants = {
  initial: {
    opacity: 0,
    scale: 0.97,
    filter: "drop-shadow(0 0 0px #FFFCF5)"
  },
  animate: {
    opacity: 1,
    scale: 1,
    filter: [
      "drop-shadow(0 0 0px #FFFCF5)",
      "drop-shadow(0 0 16px #ffeecc88)",
      "drop-shadow(0 0 0px #FFFCF5)"
    ],
    transition: { duration: 0.38, filter: { duration: .38, ease: [0.3, 1, 0.7, 1] } }
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    transition: { duration: 0.25 }
  }
};

export default function Hero() {
  const [activeTab, setActiveTab] = useState<'shorten' | 'qr'>('shorten');

  return (
    <section className="min-h-screen bg-[#0a2540] relative overflow-hidden pt-32 pb-20">
      {/* Decorative background stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[15%] left-[12%] text-white opacity-10 text-6xl">✦</div>
        <div className="absolute top-[25%] right-[15%] text-white opacity-10 text-7xl">✦</div>
        <div className="absolute bottom-[35%] left-[8%] text-white opacity-10 text-4xl">✦</div>
        <div className="absolute bottom-[20%] right-[20%] text-white opacity-10 text-3xl">✦</div>
        <div className="absolute top-[45%] right-[25%] text-white opacity-5 text-5xl">✦</div>
        <div className="absolute bottom-[45%] left-[18%] text-white opacity-5 text-2xl">○</div>
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight" style={{ fontWeight: 900 }}>
            Build stronger digital connections
          </h1>
          
          {/* Subheading */}
          <p className="text-xl md:text-2xl text-white mb-12 max-w-5xl mx-auto leading-relaxed" style={{ fontWeight: 400 }}>
            Use our URL shortener, QR Codes, and landing pages to engage your audience and connect 
            them to the right information. Build, edit, and track everything inside the Bitly Connections Platform.
          </p>

          {/* Container with transparent background card */}
          <div className="max-w-6xl mx-auto mb-16">
            {/* Blue card with no overflow */}
            <div className="bg-[#0f3854]/50 backdrop-blur-sm rounded-[3rem] p-8 border border-[#1a4d6b]/50 shadow-2xl overflow-hidden">
              
              {/* Tab Buttons */}
              <div className="flex justify-center gap-4 mb-6">
                <button
                  onClick={() => setActiveTab('shorten')}
                  className={`flex items-center gap-3 px-10 py-4 font-bold text-lg transition-all duration-300 rounded-xl ${
                    activeTab === 'shorten'
                      ? 'bg-[#FFFCF5] text-[#1a2332]'
                      : 'bg-transparent text-white border-2 border-[#2a5266]'
                  }`}
                >
                  <div className={`p-1.5 rounded-full ${activeTab === 'shorten' ? 'bg-white' : 'bg-transparent'}`}>
                    <Link2 size={26} className="text-[#ee6c4d]" strokeWidth={2.5} />
                  </div>
                  <span>Short Link</span>
                </button>
                <button
                  onClick={() => setActiveTab('qr')}
                  className={`flex items-center gap-3 px-10 py-4 font-bold text-lg transition-all duration-300 rounded-xl ${
                    activeTab === 'qr'
                      ? 'bg-[#FFFCF5] text-[#1a2332]'
                      : 'bg-transparent text-white border-2 border-[#2a5266]'
                  }`}
                >
                  <div className={`p-1.5 rounded-full ${activeTab === 'qr' ? 'bg-white' : 'bg-transparent'}`}>
                    <QrCode size={26} className="text-[#ee6c4d]" strokeWidth={2.5} />
                  </div>
                  <span>QR Code</span>
                </button>
              </div>

              {/* Main White Card - perfectly fitted, animated, no overflow */}
              <div className="relative min-h-[340px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeTab}
                    variants={cardVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="bg-[#FFFCF5] rounded-[2rem] p-12 shadow-xl w-full"
                  >
                    <h2 className="text-3xl font-bold text-[#1a2332] mb-2 text-left">
                      {activeTab === 'shorten' ? 'Shorten a long link' : 'Create a QR Code'}
                    </h2>
                    <p className="text-gray-600 mb-10 text-base text-left">
                      No credit card required.
                    </p>     
                    <div className="space-y-6">
                      <div>
                        <label className="block text-[#1a2332] font-bold mb-3 text-lg text-left">
                          {activeTab === 'shorten' ? 'Paste your long link here' : 'Paste your destination URL here'}
                        </label>
                        <input
                          type="url"
                          placeholder="https://example.com/my-long-url"
                          className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 transition-colors text-gray-700 placeholder:text-gray-400"
                        />
                      </div>
                      <button className="bg-[#0066ff] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#0052cc] transition-colors flex items-center gap-3 shadow-lg">
                        Get your link for free
                        <ArrowRight size={22} strokeWidth={2.5} />
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Sign up for free section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="max-w-5xl mx-auto"
          >
            <h3 className="text-white text-2xl md:text-3xl font-bold mb-8">
              Sign up for free. Your free plan includes:
            </h3>
            
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
              <div className="flex items-center gap-3 text-white">
                <CheckCircle size={24} className="text-[#ee6c4d] flex-shrink-0" strokeWidth={2} />
                <span className="text-base md:text-lg">5 short links/month</span>
              </div>
              
              <div className="flex items-center gap-3 text-white">
                <CheckCircle size={24} className="text-[#ee6c4d] flex-shrink-0" strokeWidth={2} />
                <span className="text-base md:text-lg">3 custom back-halves/month</span>
              </div>
              
              <div className="flex items-center gap-3 text-white">
                <CheckCircle size={24} className="text-[#ee6c4d] flex-shrink-0" strokeWidth={2} />
                <span className="text-base md:text-lg">Unlimited link clicks</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
