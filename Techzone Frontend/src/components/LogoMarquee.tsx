// Infinite scrolling marquee of hiring partner logos
const partners = [
  { name: 'Google', logo: 'https://cdn.simpleicons.org/google/4285F4' },
  { name: 'Microsoft', logo: 'https://cdn.simpleicons.org/microsoft/00a4ef' },
  { name: 'Amazon', logo: 'https://cdn.simpleicons.org/amazon/FF9900' },
  { name: 'Meta', logo: 'https://cdn.simpleicons.org/meta/0081FB' },
  { name: 'IBM', logo: 'https://cdn.simpleicons.org/ibm/052FAD' },
  { name: 'Wipro', logo: 'https://cdn.simpleicons.org/wipro/341C63' },
  { name: 'TCS', logo: 'https://cdn.simpleicons.org/tcs/1a73e8' },
  { name: 'Infosys', logo: 'https://cdn.simpleicons.org/infosys/007CC3' },
  { name: 'Accenture', logo: 'https://cdn.simpleicons.org/accenture/A100FF' },
  { name: 'Deloitte', logo: 'https://cdn.simpleicons.org/deloitte/86BC25' },
  { name: 'Zoho', logo: 'https://cdn.simpleicons.org/zoho/C8202B' },
  { name: 'Salesforce', logo: 'https://cdn.simpleicons.org/salesforce/00A1E0' },
];

function MarqueeRow({ reverse = false }: { reverse?: boolean }) {
  const doubled = [...partners, ...partners];
  return (
    <div className="marquee-wrapper overflow-hidden relative">
      <div
        className="marquee-track flex gap-10 items-center w-max"
        style={{ animation: `marquee-scroll${reverse ? '-reverse' : ''} 35s linear infinite` }}
      >
        {doubled.map((p, i) => (
          <div
            key={i}
            className="flex items-center gap-3 px-5 py-3 rounded-xl border border-border bg-card shadow-sm shrink-0 gentle-animation hover:scale-105 hover:border-primary/30 hover:shadow-md cursor-default"
          >
            <img
              src={p.logo}
              alt={p.name}
              className="w-6 h-6 object-contain"
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
            />
            <span className="text-sm font-semibold text-foreground whitespace-nowrap">{p.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LogoMarquee() {
  return (
    <section className="py-16 px-4 bg-secondary overflow-hidden border-y border-border">
      <div className="max-w-7xl mx-auto mb-10 text-center">
        <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider bg-primary/10 px-4 py-1 rounded-full mb-3">Hiring Partners</span>
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground">
          Our Graduates Work At <span className="gradient-text">Top Companies</span>
        </h2>
      </div>
      <div className="space-y-4">
        <MarqueeRow />
        <MarqueeRow reverse />
      </div>
    </section>
  );
}

