import { MapPin } from 'lucide-react';

const branches = [
  { city: 'Lakdikapul', address: "Synosoft building Second Floor, Chicha's Restaurant Lane, P & T Officers Colony, Veer Nagar, Lakdikapul, Hyderabad, Telangana 500004", tag: 'Main Campus', color: '#667eea', image: '/images/Techzone Academy image..webp' },
  { city: 'Himayat Nagar', address: 'Skill Spectrum, Badam Galli, Gagan Mahal, Himayat Nagar, Hyderabad, Telangana 500029', tag: 'Branch', color: '#4facfe', image: '/images/Techzone Himayat Nagar..webp' },
];

export function Branches() {
  return (
    <section id="our-branches" className="pt-8 pb-16 md:pt-12 md:pb-24 px-4 bg-secondary">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider bg-primary/10 px-4 py-1 rounded-full mb-4">Locations</span>
          <h2 className="text-[32px] sm:text-5xl font-heading font-bold mt-2 mb-4 leading-tight">
            Our <span className="gradient-text">Branches</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {branches.map((b, i) => (
            <a
              key={i}
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(b.address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card rounded-2xl overflow-hidden text-center gentle-animation hover:-translate-y-2 flex flex-col h-full group"
            >
              {b.image && (
                <div className="w-full h-48 overflow-hidden shrink-0 border-b border-border/50">
                  <img src={b.image} alt={b.city} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
              )}
              <div className="p-6 flex flex-col flex-1">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 shrink-0 transition-transform duration-300 group-hover:scale-110" style={{ background: `${b.color}15` }}>
                  <MapPin size={24} style={{ color: b.color }} />
                </div>
                <div className="mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full" style={{ background: `${b.color}15`, color: b.color }}>{b.tag}</span>
                </div>
                <h3 className="font-heading font-semibold text-foreground text-xl mb-2">{b.city}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">{b.address}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

