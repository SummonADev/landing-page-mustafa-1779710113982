import type { Stat } from '@/types';

const stats: Stat[] = [
  { value: '10K+', label: 'Developers' },
  { value: '2M+', label: 'Deployments' },
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '<30s', label: 'Avg Deploy Time' },
];

export default function Stats() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#1A1A2E] rounded-3xl card-border p-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="gradient-text text-5xl font-extrabold mb-2">{stat.value}</div>
                <div className="text-white/40 text-sm font-medium uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
