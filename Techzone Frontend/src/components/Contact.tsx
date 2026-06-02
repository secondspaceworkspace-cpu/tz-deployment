import { Phone, Mail, MapPin, MessageCircle, ArrowRight } from 'lucide-react';

export function Contact() {
  const whatsappMsg = encodeURIComponent('Hi, I want to know more about your courses at TechZone Academy.');

  // The deployed URL of your CRM, or fallback to Firebase Live URL for testing
  const crmDomain = import.meta.env.VITE_CRM_URL || "https://crm-iframe-8a219.web.app";
  const iframeSrc = `${crmDomain}/forms/embed/default`;

  return (
    <section id="contact" className="py-16 md:py-24 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-accent-orange uppercase tracking-wider bg-accent-orange/10 px-4 py-1 rounded-full mb-4">Get Started</span>
          <h2 className="text-[32px] sm:text-5xl font-heading font-bold mt-2 mb-4 leading-tight">
            Start Your <span className="gradient-text">Journey Today</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
            Fill in the form below and our career counselor will get back to you with a personalized learning plan.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Form Replaced by CRM IFrame */}
          <div className="w-full flex items-start justify-center">
            <iframe 
              src={iframeSrc}
              width="100%" 
              height="700px" 
              style={{ border: 'none', borderRadius: '16px', background: 'transparent' }}
              loading="lazy"
              title="Student Enrollment Form"
            ></iframe>
          </div>

          {/* Info */}
          <div className="space-y-5">
            <a 
              href="tel:+916304872757" 
              className="glass-card rounded-2xl p-5 flex items-start gap-4 hover:border-primary/30 transition-all group cursor-pointer"
            >
              <img src="/assets/contact-icons/call.png" alt="Call" className="w-10 h-10 object-contain shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
              <div>
                <h3 className="font-heading font-semibold text-foreground mb-0.5">Call Us</h3>
                <p className="text-muted-foreground text-sm group-hover:text-primary transition-colors">+91 6304872757</p>
                <p className="text-muted-foreground text-xs">Mon - Fri, 9AM - 7PM</p>
                <p className="text-muted-foreground text-xs">Sat, 9AM - 4PM</p>
              </div>
            </a>
            <a 
              href="mailto:tzacademy.official@gmail.com" 
              className="glass-card rounded-2xl p-5 flex items-start gap-4 hover:border-primary/30 transition-all group"
            >
              <img src="/assets/contact-icons/mail.png" alt="Email" className="w-10 h-10 object-contain shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
              <div>
                <h3 className="font-heading font-semibold text-foreground mb-0.5">Email Us</h3>
                <p className="text-muted-foreground text-sm">tzacademy.official@gmail.com</p>
                <p className="text-primary text-xs font-semibold mt-1 flex items-center gap-1">Send an email <ArrowRight size={12} /></p>
              </div>
            </a>
            <a href="/#our-branches" className="glass-card rounded-2xl p-5 flex items-start gap-4 hover:border-primary/30 transition-all group">
              <img src="/assets/contact-icons/visit.png" alt="Location" className="w-10 h-10 object-contain shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
              <div>
                <h3 className="font-heading font-semibold text-foreground mb-0.5">Visit Us</h3>
                <p className="text-muted-foreground text-sm">Synosoft building Second Floor, Chicha's Restaurant Lane, P & T Officers Colony, Veer Nagar, Lakdikapul, Hyderabad, Telangana 500004</p>
                <p className="text-primary text-xs font-semibold mt-2 flex items-center gap-1">View all locations <ArrowRight size={12} /></p>
              </div>
            </a>

            <a
              href={`https://wa.me/916304872757?text=${whatsappMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                if (window.gtag) {
                  window.gtag('event', 'click_whatsapp', {
                    location: 'contact_section'
                  });
                }
              }}
              className="flex items-center justify-center gap-2 w-full rounded-xl py-4 text-base font-semibold gentle-animation text-white hover:shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:-translate-y-1 active:scale-95"
              style={{ background: 'linear-gradient(135deg, #25d366, #128c7e)' }}
            >
              <MessageCircle size={20} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

