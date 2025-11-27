'use client';

import { motion } from 'framer-motion';

export default function SocialProof() {
  return (
    <section className="py-16 bg-bitly-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
            Adopted and loved by millions of users for over a decade
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <StatCard number="5B+" label="Clicks & Scans" />
            <StatCard number="800+" label="App Integrations" />
            <StatCard number="90%" label="Fortune 500" />
            <StatCard number="100+" label="Countries" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StatCard({ number, label }: { number: string; label: string }) {
  return (
    <div className="text-white">
      <div className="text-4xl md:text-5xl font-bold mb-2 text-bitly-orange">{number}</div>
      <div className="text-bitly-light-blue text-sm md:text-base">{label}</div>
    </div>
  );
}
