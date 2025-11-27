'use client';

import { motion } from 'framer-motion';
import { BarChart3, Globe, MousePointer, TrendingUp, ArrowRight } from 'lucide-react';

export default function Analytics() {
  return (
    <section className="py-20 bg-[#0a2540]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#ee6c4d] mb-6">
              More than a link shortener
            </h2>
            <p className="text-xl text-white mb-8 leading-relaxed">
              Knowing how your clicks and scans are performing should be as easy as making them. 
              Track, analyze, and optimize all your connections in one place.
            </p>

            <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-[#0a2540] transition-all flex items-center gap-3 group">
              Get started for free
              <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" strokeWidth={2.5} />
            </button>

            <div className="grid grid-cols-2 gap-6 mt-12">
              <AnalyticsFeature
                icon={<BarChart3 size={24} />}
                title="Real-time analytics"
                description="See clicks and scans as they happen"
              />
              <AnalyticsFeature
                icon={<Globe size={24} />}
                title="Global insights"
                description="Understand your audience location"
              />
              <AnalyticsFeature
                icon={<TrendingUp size={24} />}
                title="Performance tracking"
                description="Monitor trends over time"
              />
              <AnalyticsFeature
                icon={<MousePointer size={24} />}
                title="Click-through rates"
                description="Measure engagement"
              />
            </div>
          </motion.div>

          {/* Right side - Browser Mockup with Dashboard */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Browser window mockup */}
            <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
              {/* Browser chrome */}
              <div className="bg-gray-100 px-4 py-3 flex items-center gap-2 border-b border-gray-300">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="flex-1 bg-white rounded px-3 py-1 text-xs text-gray-500 flex items-center gap-2 ml-3">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <span>bitly.com/dashboard</span>
                </div>
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>

              {/* Dashboard Content */}
              <div className="bg-gray-50 p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-[#0a2540]">Your Connections Platform</h3>
                    <p className="text-gray-600 text-sm">Track and analyze performance</p>
                  </div>
                  <button className="bg-[#ee6c4d] text-white px-4 py-2 rounded-lg text-sm font-semibold">
                    + Create
                  </button>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <StatCard value="12.5K" label="Total Clicks" color="bg-blue-500" />
                  <StatCard value="87%" label="CTR" color="bg-green-500" />
                  <StatCard value="45" label="Countries" color="bg-purple-500" />
                </div>

                {/* Chart Area */}
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-gray-900">Clicks over time</h4>
                    <div className="flex gap-2 text-xs">
                      <button className="px-3 py-1 bg-[#ee6c4d] text-white rounded-full">7D</button>
                      <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full">30D</button>
                      <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full">90D</button>
                    </div>
                  </div>
                  
                  {/* Professional Chart */}
                  <div className="h-40 flex items-end justify-between gap-2">
                    {[65, 45, 85, 92, 78, 95, 88, 72, 90, 82, 76, 94, 88, 85].map((height, index) => (
                      <div
                        key={index}
                        className="flex-1 bg-gradient-to-t from-[#ee6c4d] to-[#ff8f6d] rounded-t hover:opacity-80 transition-opacity cursor-pointer relative group"
                        style={{ height: `${height}%` }}
                      >
                        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          {Math.floor(height * 10)} clicks
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* X-axis labels */}
                  <div className="flex justify-between mt-2 text-xs text-gray-500">
                    <span>Mon</span>
                    <span>Tue</span>
                    <span>Wed</span>
                    <span>Thu</span>
                    <span>Fri</span>
                    <span>Sat</span>
                    <span>Sun</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating notification */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="absolute -bottom-4 -left-4 bg-white rounded-lg shadow-xl p-4 border border-gray-200"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="text-green-600" size={20} />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">+23% this week</p>
                  <p className="text-xs text-gray-500">Keep it up!</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function AnalyticsFeature({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="text-[#ee6c4d]">
        {icon}
      </div>
      <div>
        <h3 className="font-bold text-white text-sm mb-1">{title}</h3>
        <p className="text-gray-400 text-xs">{description}</p>
      </div>
    </div>
  );
}

function StatCard({ value, label, color }: { value: string; label: string; color: string }) {
  return (
    <div className="bg-white rounded-lg p-3 shadow-sm">
      <div className={`w-8 h-1 ${color} rounded mb-2`}></div>
      <div className="text-2xl font-bold text-gray-900">{value}</div>
      <div className="text-xs text-gray-600">{label}</div>
    </div>
  );
}
