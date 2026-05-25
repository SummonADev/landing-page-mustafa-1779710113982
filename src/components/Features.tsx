import { Zap, Shield, GitBranch, Terminal, BarChart2, Globe } from 'lucide-react';
import type { ReactNode } from 'react';

type FeatureCard = {
  icon: ReactNode;
  title: string;
  description: string;
  accent: string;
};

const features: FeatureCard[] = [
  {
    icon: <Zap className="w-5 h-5" />,
    title: 'Lightning Deployments',
    description: 'Deploy to any cloud in under 30 seconds. Automatic rollbacks and zero-downtime updates built in.',
    accent: '#6C63FF',
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: 'Enterprise Security',
    description: 'SOC2 compliant with end-to-end encryption, RBAC, audit logs, and SSO out of the box.',
    accent: '#FF6584',
  },
  {
    icon: <GitBranch className="w-5 h-5" />,
    title: 'Git-Native Workflow',
    description: 'Every branch gets its own preview environment. Merge with confidence, ship without fear.',
    accent: '#6C63FF',
  },
  {
    icon: <Terminal className="w-5 h-5" />,
    title: 'Powerful CLI & API',
    description: 'Automate everything with our feature-rich CLI and RESTful API. Integrate with any tool.',
    accent: '#FF6584',
  },
  {
    icon: <BarChart2 className="w-5 h-5" />,
    title: 'Real-time Analytics',
    description: 'Deep insights into performance, errors, and usage patterns. Actionable data, not noise.',
    accent: '#6C63FF',
  },
  {
    icon: <Globe className="w-5 h-5" />,
    title: 'Global Edge Network',
    description: 'Serve users from 50+ edge locations worldwide. Sub-50ms response times, guaranteed.',
    accent: '#FF6584',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#6C63FF]/10 border border-[#6C63FF]/20 rounded-full px-4 py-1.5 mb-4">
            <span className="text-sm text-[#6C63FF] font-medium">Everything you need</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Built for <span className="gradient-text">Modern Teams</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            From solo developers to enterprise teams, Nexus adapts to your workflow.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="group bg-[#1A1A2E] card-border rounded-2xl p-6 card-hover transition-all duration-300"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-5"
                style={{ background: `${f.accent}20`, color: f.accent }}
              >
                {f.icon}
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
