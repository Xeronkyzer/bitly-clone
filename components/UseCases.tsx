'use client';

import { motion } from 'framer-motion';
import { Megaphone, ShoppingCart, Users, Code } from 'lucide-react';

export default function UseCases() {
  const useCases = [
    {
      icon: <Megaphone size={40} />,
      title: 'Social Media Managers',
      description: 'Track engagement across all your social platforms with shortened links and QR codes.',
      color: 'from-bitly-orange to-red-400'
    },
    {
      icon: <ShoppingCart size={40} />,
      title: 'Retail & E-commerce',
      description: 'Drive more sales with trackable links in your marketing campaigns and product packaging.',
      color: 'from-bitly-blue to-blue-400'
    },
    {
      icon: <Users size={40} />,
      title: 'Enterprise Teams',
      description: 'Centralize link management for your entire organization with advanced permissions.',
      color: 'from-purple-500 to-pink-400'
    },
    {
      icon: <Code size={40} />,
      title: 'Developers',
      description: 'Integrate our powerful API to automate link creation and track performance at scale.',
      color: 'from-green-500 to-teal-400'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-bitly-navy mb-4">
            See how other businesses use Bitly
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Organizations of all sizes trust Bitly to create, share, and track links
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {useCases.map((useCase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${useCase.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              <div className="relative z-10">
                <div className="text-bitly-orange mb-4 group-hover:scale-110 transition-transform duration-300">
                  {useCase.icon}
                </div>
                <h3 className="text-xl font-bold text-bitly-navy mb-3">{useCase.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{useCase.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
