export default function LogoStrip() {
  const logos = [
    'Vercel', 'GitHub', 'AWS', 'Stripe', 'Figma', 'Notion', 'Linear', 'Slack',
  ];

  return (
    <section className="py-12 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-white/30 text-sm mb-8 uppercase tracking-widest font-medium">
          Trusted by teams at
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {logos.map((logo) => (
            <span
              key={logo}
              className="text-white/20 hover:text-white/50 text-lg font-bold tracking-tight transition-colors cursor-default"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
