'use client';

import { motion } from 'framer-motion';
import { Link2, QrCode, FileText } from 'lucide-react';

export default function PlatformFeatures() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-bitly-navy mb-4">
            The Bitly Connections Platform
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            All the products you need to build brand connections, manage links and QR Codes, 
            and connect with audiences everywhere, in a single unified platform.
          </p>
        </motion.div>

        {/* Three Main Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <FeatureCard
            title="Popular URL Shortening Features"
            icon={<Link2 size={32} />}
            features={[
              'URL shortening at scale',
              'AI-generated custom domains',
              'URL redirects',
              'Advanced analytics & tracking'
            ]}
            delay={0}
          />
          
          <FeatureCard
            title="Popular QR Code Features"
            icon={<QrCode size={32} />}
            features={[
              'Fully customizable QR Codes',
              'Dynamic QR Codes',
              'QR Code types & destination options',
              'Advanced analytics & tracking'
            ]}
            delay={0.1}
          />
          
          <FeatureCard
            title="Popular Landing Page Features"
            icon={<FileText size={32} />}
            features={[
              'Custom URLs for social media',
              'Customizable landing page',
              'Easy-to-manage links',
              'Link and landing page tracking'
            ]}
            delay={0.2}
          />
        </div>
      </div>
    </section>
  );
}

interface FeatureCardProps {
  title: string;
  icon: React.ReactNode;
  features: string[];
  delay: number;
}

function FeatureCard({ title, icon, features, delay }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="bg-gradient-to-br from-bitly-light-blue to-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 group"
    >
      <div className="text-bitly-orange mb-4 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-bitly-navy mb-6">{title}</h3>
      <ul className="space-y-3">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <span className="text-bitly-orange mr-2 mt-1 font-bold">•</span>
            <span className="text-gray-700">{feature}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
