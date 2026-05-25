import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden gradient-bg p-12 sm:p-16 text-center glow">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight">
              Ready to Build the Future?
            </h2>
            <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">
              Join 10,000+ developers who ship faster, smarter, and with more confidence using Nexus.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#pricing"
                className="bg-white text-[#6C63FF] font-semibold px-8 py-3.5 rounded-xl hover:bg-white/90 transition-all flex items-center gap-2 text-base"
              >
                Get Started Free
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="text-white/80 hover:text-white font-medium px-6 py-3.5 border border-white/20 hover:border-white/40 rounded-xl transition-all text-base"
              >
                Talk to Sales
              </a>
            </div>
            <p className="text-white/50 text-sm mt-6">No credit card required · Free forever plan · Deploy in minutes</p>
          </div>
        </div>
      </div>
    </section>
  );
}
