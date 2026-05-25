import { Check, Zap } from 'lucide-react';
import clsx from 'clsx';
import type { PricingTier } from '@/types';

const tiers: PricingTier[] = [
  {
    name: 'Starter',
    price: '$0',
    period: 'forever',
    description: 'Perfect for side projects and solo devs getting started.',
    features: [
      '3 projects',
      '5 GB storage',
      'Shared compute',
      'Community support',
      'Basic analytics',
    ],
    cta: 'Start for Free',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$29',
    period: 'per month',
    description: 'Everything you need to ship faster and collaborate at scale.',
    features: [
      'Unlimited projects',
      '100 GB storage',
      'Dedicated compute',
      'Priority support',
      'Advanced analytics',
      'Preview environments',
      'Custom domains',
    ],
    cta: 'Start Pro Trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'per month',
    description: 'For large teams who need security, compliance, and control.',
    features: [
      'Everything in Pro',
      'SSO & RBAC',
      'SOC2 compliance',
      'Dedicated infra',
      'SLA guarantee',
      'Custom contracts',
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#6C63FF]/10 border border-[#6C63FF]/20 rounded-full px-4 py-1.5 mb-4">
            <span className="text-sm text-[#6C63FF] font-medium">Simple pricing</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Start Free, <span className="gradient-text">Scale Confidently</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            No hidden fees. No surprises. Cancel anytime.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={clsx(
                'rounded-2xl p-8 flex flex-col gap-6 transition-all duration-300',
                tier.highlighted
                  ? 'bg-[#6C63FF] glow scale-105 border-0'
                  : 'bg-[#1A1A2E] card-border hover:border-[#6C63FF]/30'
              )}
            >
              {/* Label */}
              <div>
                {tier.highlighted && (
                  <div className="inline-flex items-center gap-1.5 bg-white/20 rounded-full px-3 py-1 text-xs font-semibold text-white mb-3">
                    <Zap className="w-3 h-3" />
                    Most Popular
                  </div>
                )}
                <div className={clsx('text-lg font-bold mb-1', tier.highlighted ? 'text-white' : 'text-white')}>
                  {tier.name}
                </div>
                <p className={clsx('text-sm', tier.highlighted ? 'text-white/70' : 'text-white/40')}>
                  {tier.description}
                </p>
              </div>

              {/* Price */}
              <div className="flex items-end gap-1">
                <span className={clsx('text-5xl font-extrabold', tier.highlighted ? 'text-white' : 'text-white')}>
                  {tier.price}
                </span>
                <span className={clsx('text-sm mb-2', tier.highlighted ? 'text-white/60' : 'text-white/40')}>
                  /{tier.period}
                </span>
              </div>

              {/* Features */}
              <ul className="flex flex-col gap-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5">
                    <div className={clsx(
                      'w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0',
                      tier.highlighted ? 'bg-white/20' : 'bg-[#6C63FF]/20'
                    )}>
                      <Check className={clsx('w-3 h-3', tier.highlighted ? 'text-white' : 'text-[#6C63FF]')} />
                    </div>
                    <span className={clsx('text-sm', tier.highlighted ? 'text-white/90' : 'text-white/60')}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#"
                className={clsx(
                  'mt-auto block text-center font-semibold px-6 py-3 rounded-xl text-sm transition-all',
                  tier.highlighted
                    ? 'bg-white text-[#6C63FF] hover:bg-white/90'
                    : 'bg-[#6C63FF]/10 text-[#6C63FF] border border-[#6C63FF]/30 hover:bg-[#6C63FF]/20'
                )}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
