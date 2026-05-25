import { Star } from 'lucide-react';
import type { Testimonial } from '@/types';

const testimonials: Testimonial[] = [
  {
    name: 'Sarah Chen',
    role: 'CTO',
    company: 'Luminary AI',
    avatar: 'SC',
    quote: 'Nexus cut our deployment time by 80%. It\'s the backbone of our entire infrastructure. I genuinely can\'t imagine going back.',
    rating: 5,
  },
  {
    name: 'Marcus Rivera',
    role: 'Lead Engineer',
    company: 'Stackflow',
    avatar: 'MR',
    quote: 'The preview environments alone saved us countless hours of review time. Our team ships with so much more confidence now.',
    rating: 5,
  },
  {
    name: 'Priya Nair',
    role: 'DevOps Lead',
    company: 'CloudBase',
    avatar: 'PN',
    quote: 'The analytics are incredible. We caught a performance regression in production within minutes instead of days.',
    rating: 5,
  },
  {
    name: 'Tom Erikson',
    role: 'Founder',
    company: 'Launchpad.io',
    avatar: 'TE',
    quote: 'As a solo founder, Nexus gave me superpowers. I ship features as fast as a full team. The DX is second to none.',
    rating: 5,
  },
  {
    name: 'Aisha Williams',
    role: 'VP Engineering',
    company: 'Meridian',
    avatar: 'AW',
    quote: 'Enterprise-grade security without the enterprise headache. SSO and RBAC setup took us less than an hour.',
    rating: 5,
  },
  {
    name: 'Jake Thornton',
    role: 'Full Stack Dev',
    company: 'FreelanceOps',
    avatar: 'JT',
    quote: 'Every client I bring to Nexus becomes a long-term client. The uptime and reliability is just unmatched in the industry.',
    rating: 5,
  },
];

const avatarColors = [
  'from-purple-500 to-indigo-500',
  'from-pink-500 to-rose-500',
  'from-violet-500 to-purple-500',
  'from-indigo-500 to-blue-500',
  'from-rose-500 to-pink-500',
  'from-blue-500 to-violet-500',
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#6C63FF]/10 border border-[#6C63FF]/20 rounded-full px-4 py-1.5 mb-4">
            <span className="text-sm text-[#6C63FF] font-medium">Wall of love</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Developers <span className="gradient-text">Love Nexus</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Don't take our word for it — here's what our community says.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-[#1A1A2E] card-border rounded-2xl p-6 flex flex-col gap-4 hover:border-[#6C63FF]/30 transition-all duration-300">
              {/* Stars */}
              <div className="flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star key={s} className="w-4 h-4 text-yellow-400 fill-current" />
                ))}
              </div>
              {/* Quote */}
              <p className="text-white/70 text-sm leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</p>
              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${avatarColors[i % avatarColors.length]} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-white/40 text-xs">{t.role} · {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
