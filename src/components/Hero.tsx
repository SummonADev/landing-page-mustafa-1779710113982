import { ArrowRight, Play, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#6C63FF]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-40 left-10 w-[300px] h-[300px] bg-[#FF6584]/8 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-20 right-10 w-[250px] h-[250px] bg-[#6C63FF]/8 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        {/* Badge */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 bg-[#6C63FF]/10 border border-[#6C63FF]/20 rounded-full px-4 py-1.5">
            <Star className="w-3.5 h-3.5 text-[#6C63FF] fill-current" />
            <span className="text-sm text-[#6C63FF] font-medium">Rated #1 Dev Tool of 2025</span>
          </div>
        </div>

        {/* Headline */}
        <h1 className="text-center text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight mb-6">
          Build Faster.
          <br />
          <span className="gradient-text">Ship Smarter.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-center text-lg sm:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed">
          Nexus is the all-in-one developer platform that eliminates friction, automates your
          workflow, and gets your ideas to production in record time.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#pricing"
            className="gradient-bg text-white font-semibold px-8 py-3.5 rounded-xl hover:opacity-90 transition-all glow flex items-center gap-2 text-base"
          >
            Start for Free
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#features"
            className="flex items-center gap-2 text-white/70 hover:text-white font-medium px-6 py-3.5 rounded-xl border border-white/10 hover:border-white/20 transition-all text-base"
          >
            <Play className="w-4 h-4" />
            Watch Demo
          </a>
        </div>

        {/* Social proof */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-white/40 text-sm">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {['bg-purple-400', 'bg-pink-400', 'bg-indigo-400', 'bg-violet-400'].map((c, i) => (
                <div key={i} className={`w-7 h-7 rounded-full ${c} border-2 border-[#0F0F1A]`} />
              ))}
            </div>
            <span>10,000+ developers</span>
          </div>
          <div className="hidden sm:block w-1 h-1 rounded-full bg-white/20" />
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="w-3.5 h-3.5 text-yellow-400 fill-current" />
            ))}
            <span className="ml-1">4.9 / 5 rating</span>
          </div>
          <div className="hidden sm:block w-1 h-1 rounded-full bg-white/20" />
          <span>No credit card required</span>
        </div>

        {/* Hero Image / Dashboard Preview */}
        <div className="mt-16 relative">
          <div className="rounded-2xl overflow-hidden border border-white/10 glow bg-[#1A1A2E]" style={{ aspectRatio: '16/9', maxWidth: '900px', margin: '0 auto' }}>
            {/* Fake Dashboard UI */}
            <div className="w-full h-full flex flex-col">
              {/* Top Bar */}
              <div className="flex items-center gap-2 px-4 py-3 bg-[#252540] border-b border-white/5">
                <div className="w-3 h-3 rounded-full bg-red-400/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-400/70" />
                <div className="w-3 h-3 rounded-full bg-green-400/70" />
                <div className="flex-1 mx-4">
                  <div className="bg-[#1A1A2E] rounded-md px-3 py-1 text-xs text-white/30 w-48">nexus.dev/dashboard</div>
                </div>
              </div>
              {/* Content */}
              <div className="flex flex-1 overflow-hidden">
                {/* Sidebar */}
                <div className="w-12 sm:w-48 bg-[#1A1A2E] border-r border-white/5 p-3 flex flex-col gap-2">
                  {['Dashboard', 'Projects', 'Deployments', 'Analytics', 'Team', 'Settings'].map((item) => (
                    <div key={item} className={`rounded-md px-2 py-1.5 text-xs text-white/50 ${
                      item === 'Dashboard' ? 'bg-[#6C63FF]/20 text-[#6C63FF]' : ''
                    }`}>
                      <span className="hidden sm:block">{item}</span>
                      <span className="sm:hidden block w-5 h-1.5 rounded bg-white/10" />
                    </div>
                  ))}
                </div>
                {/* Main */}
                <div className="flex-1 p-4 overflow-hidden">
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {[
                      { label: 'Deployments', val: '128', color: 'text-[#6C63FF]' },
                      { label: 'Uptime', val: '99.9%', color: 'text-green-400' },
                      { label: 'Team Members', val: '24', color: 'text-[#FF6584]' },
                    ].map((stat) => (
                      <div key={stat.label} className="bg-[#252540] rounded-lg p-3">
                        <div className={`text-lg font-bold ${stat.color}`}>{stat.val}</div>
                        <div className="text-xs text-white/30 mt-0.5">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                  {/* Chart placeholder */}
                  <div className="bg-[#252540] rounded-lg p-3 mb-3">
                    <div className="text-xs text-white/40 mb-3">Deployment Activity</div>
                    <div className="flex items-end gap-1 h-16">
                      {[40, 65, 45, 80, 60, 90, 75, 85, 70, 95, 80, 100].map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-sm"
                          style={{
                            height: `${h}%`,
                            background: `rgba(108, 99, 255, ${0.3 + (h / 100) * 0.7})`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  {/* List */}
                  <div className="bg-[#252540] rounded-lg p-3">
                    <div className="text-xs text-white/40 mb-2">Recent Deployments</div>
                    {['main → production', 'feat/auth → staging', 'fix/ui → preview'].map((dep) => (
                      <div key={dep} className="flex items-center justify-between py-1.5 border-b border-white/5 last:border-0">
                        <span className="text-xs text-white/60">{dep}</span>
                        <span className="text-xs text-green-400">● Live</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Gradient overlay at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0F0F1A] to-transparent" />
        </div>
      </div>
    </section>
  );
}
