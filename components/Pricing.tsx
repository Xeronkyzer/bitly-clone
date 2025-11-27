'use client';

import { Check } from 'lucide-react';
import Link from 'next/link';

export default function Pricing() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1f3246] mb-4">
            Connect to your audience with branded links, QR Codes, and landing pages that will get their attention.
          </h2>
          <div className="inline-block bg-[#fff4e6] px-4 py-2 rounded-lg mt-6">
            <p className="text-[#ee6c4d] font-semibold">Save up to 34% with our annual plans</p>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {/* Free Plan */}
          <PricingCard
            name="Free"
            price="$0"
            period="/month"
            description="Try it out for free"
            features={[
              { highlight: '2', text: 'QR Codes/month' },
              { highlight: '5', text: 'links/month' },
              { highlight: '2', text: 'custom landing pages' },
              '3 custom back-halves/month',
              'Unlimited clicks & QR Code scans',
              'QR Code customizations',
            ]}
            buttonText="Get Started"
            buttonLink="/signup"
            popular={false}
          />

          {/* Core Plan */}
          <PricingCard
            name="Core"
            price="$10"
            period="/month"
            annualPrice="(annual charge of $120)"
            badge="Annual Plan Only"
            description="Unlock powerful data"
            subtext="Everything in Free, plus:"
            features={[
              { highlight: '5', text: 'QR Codes/month' },
              { highlight: '100', text: 'links/month' },
              { highlight: '5', text: 'custom landing pages' },
              '30 days of click & scan data',
              'UTM Builder',
              'Advanced QR Code customizations',
              'Link & QR Code redirects',
            ]}
            buttonText="Get Started"
            buttonLink="/signup?plan=core"
            popular={false}
          />

          {/* Growth Plan */}
          <PricingCard
            name="Growth"
            price="$29"
            period="/month"
            monthlyPrice="$35"
            annualPrice="(annual charge of $348)"
            description="Create memorable brand experiences"
            subtext="Everything in Core, plus:"
            features={[
              { highlight: '10', text: 'QR Codes/month' },
              { highlight: '500', text: 'links/month' },
              { highlight: '10', text: 'custom landing pages' },
              'Complimentary custom domain*',
              'Branded links',
              '4 months of click & scan data',
              'Bulk link & QR Code creation',
            ]}
            buttonText="Get Started"
            buttonLink="/signup?plan=growth"
            popular={true}
          />

          {/* Premium Plan */}
          <PricingCard
            name="Premium"
            price="$199"
            period="/month"
            monthlyPrice="$239"
            annualPrice="(annual charge of $2,388)"
            description="Scale your connections"
            subtext="Everything in Growth, plus:"
            features={[
              { highlight: '200', text: 'QR Codes/month' },
              { highlight: '3,000', text: 'links/month' },
              { highlight: '20', text: 'custom landing pages' },
              '1 year of click & scan data',
              'Custom campaign-level tracking',
              'City-level and device type click & scan data',
              'Mobile deep linking',
            ]}
            buttonText="Get Started"
            buttonLink="/signup?plan=premium"
            popular={false}
          />
        </div>

        {/* Enterprise Card */}
        <div className="bg-gradient-to-r from-[#0a2540] to-[#1a3a5a] rounded-2xl p-8 md:p-12 text-white">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-3xl font-bold mb-4">Enterprise</h3>
                <p className="text-lg mb-6 text-gray-200">
                  One platform for teams to collaborate on short links, QR Codes, and landing pages at scale. 
                  Power your business with advanced analytics, seamless integrations, and trusted security.
                </p>
                <div className="text-2xl font-bold mb-6">Custom pricing</div>
                <Link
                  href="/contact-sales"
                  className="inline-block bg-[#ee6c4d] text-white px-8 py-3 rounded-lg font-bold hover:bg-[#d95418] transition-colors"
                >
                  Get a Quote
                </Link>
              </div>
              <div>
                <p className="text-sm font-semibold mb-4 text-gray-300">
                  Custom number of links, QR Codes, and landing pages
                </p>
                <p className="text-sm font-semibold mb-3 text-gray-300">Everything in Premium, plus:</p>
                <ul className="space-y-2">
                  {[
                    'Multiple users & group permission management',
                    'At-scale link & QR Code generation',
                    'Advanced performance tracking',
                    'Customized onboarding & priority support',
                    'Dedicated customer success manager',
                    'High-volume API & webhook access',
                    '99.9% SLA uptime',
                    'SSO logins',
                  ].map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <Check size={18} className="text-[#ee6c4d] flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <p className="text-sm text-gray-600 text-center mt-8">
          *Custom domain registration included with subscription
        </p>
      </div>
    </section>
  );
}

interface Feature {
  highlight?: string;
  text?: string;
}

interface PricingCardProps {
  name: string;
  price: string;
  period: string;
  monthlyPrice?: string;
  annualPrice?: string;
  badge?: string;
  description: string;
  subtext?: string;
  features: (string | Feature)[];
  buttonText: string;
  buttonLink: string;
  popular: boolean;
}

function PricingCard({
  name,
  price,
  period,
  monthlyPrice,
  annualPrice,
  badge,
  description,
  subtext,
  features,
  buttonText,
  buttonLink,
  popular,
}: PricingCardProps) {
  return (
    <div
      className={`relative bg-white border-2 ${
        popular ? 'border-[#ee6c4d] shadow-xl scale-105' : 'border-gray-200'
      } rounded-xl p-6 flex flex-col`}
    >
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#ee6c4d] text-white px-4 py-1 rounded-full text-sm font-bold">
          Most Popular
        </div>
      )}
      
      {badge && (
        <div className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full mb-4 inline-block self-start">
          {badge}
        </div>
      )}

      <h3 className="text-2xl font-bold text-[#1f3246] mb-2">{name}</h3>
      
      <div className="mb-4">
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-bold text-[#1f3246]">{price}</span>
          <span className="text-gray-600">{period}</span>
        </div>
        {monthlyPrice && (
          <div className="text-sm text-gray-500 line-through">{monthlyPrice}/month</div>
        )}
        {annualPrice && (
          <div className="text-xs text-gray-600 mt-1">{annualPrice}</div>
        )}
      </div>

      <p className="font-semibold text-[#1f3246] mb-2">{description}</p>
      {subtext && <p className="text-sm text-gray-600 mb-4">{subtext}</p>}

      <ul className="space-y-3 mb-6 flex-grow">
        {features.map((feature, index) => {
          if (typeof feature === 'string') {
            return (
              <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                <Check size={18} className="text-green-600 flex-shrink-0 mt-0.5" />
                <span>{feature}</span>
              </li>
            );
          } else {
            return (
              <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                <Check size={18} className="text-green-600 flex-shrink-0 mt-0.5" />
                <span>
                  <strong className="font-bold text-[#1f3246]">{feature.highlight}</strong> {feature.text}
                </span>
              </li>
            );
          }
        })}
      </ul>

      <Link
        href={buttonLink}
        className={`block text-center py-3 rounded-lg font-bold transition-colors ${
          popular
            ? 'bg-[#ee6c4d] text-white hover:bg-[#d95418]'
            : 'bg-blue-600 text-white hover:bg-blue-700'
        }`}
      >
        {buttonText}
      </Link>
    </div>
  );
}
