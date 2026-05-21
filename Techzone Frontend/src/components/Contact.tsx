import { useState } from 'react';
import { Send, Phone, Mail, MapPin, MessageCircle, ArrowRight, Loader2 } from 'lucide-react';
import { Button } from './ui/button';
import { useToast } from '@/hooks/use-toast';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export function Contact() {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: '', phone: '', email: '', course: '', time: 'Anytime' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const courses = [
    'Data Science with Generative AI',
    'Data Analytics with Generative AI',
    'AI & ML with Generative AI',
    'Prompt Engineering',
    'Data Engineering',
    'Digital Marketing with AI',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.email.trim() || !form.course || !form.time) {
      toast({ title: 'Please fill all required fields', variant: 'destructive' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      toast({ title: 'Please enter a valid email', variant: 'destructive' });
      return;
    }
    if (form.phone.replace(/\D/g, '').length < 10) {
      toast({ title: 'Please enter a valid phone number', variant: 'destructive' });
      return;
    }
    
    setIsSubmitting(true);

    try {
      // 1. Save to Firestore 'callback_requests' collection
      await addDoc(collection(db, "callback_requests"), {
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        course: form.course,
        preferredTime: form.time,
        status: 'new', // Default status for admin dashboard
        createdAt: serverTimestamp()
      });

      // 2. Show user success feedback
      toast({ 
        title: '🎉 Request Submitted Successfully!', 
        description: 'Thank you for your interest! Our career counselor will get back to you within 24 hours to discuss your personalized learning plan.' 
      });

      // 3. Track custom event in GA4
      if (window.gtag) {
        window.gtag('event', 'form_Submit', {
          form_name: 'request_callback',
          course: form.course
        });
      }

      // 4. Reset form
      setForm({ name: '', phone: '', email: '', course: '', time: 'Anytime' });
    } catch (error) {
      console.error("Error saving lead:", error);
      toast({ 
        title: 'Something went wrong', 
        description: 'Failed to save your request. Please try again or chat on WhatsApp directly.',
        variant: 'destructive' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappMsg = encodeURIComponent('Hi, I want to know more about your courses at TechZone Academy.');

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
          {/* Form */}
          <div className="glass-card rounded-2xl p-5 sm:p-8">
            <h3 className="font-heading font-semibold text-xl text-foreground mb-6">Request a Callback</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Full Name</label>
                <input
                  type="text"
                  maxLength={100}
                  value={form.name}
                  onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                  className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary gentle-animation"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Phone Number</label>
                <input
                  type="tel"
                  maxLength={15}
                  value={form.phone}
                  onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                  className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary gentle-animation"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Email Address</label>
                <input
                  type="email"
                  maxLength={255}
                  value={form.email}
                  onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                  className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary gentle-animation"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Select Course</label>
                <select
                  value={form.course}
                  onChange={e => setForm(p => ({ ...p, course: e.target.value }))}
                  className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary gentle-animation"
                >
                  <option value="">Choose a course...</option>
                  {courses.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Preferred Call Time</label>
                <select
                  value={form.time}
                  onChange={e => setForm(p => ({ ...p, time: e.target.value }))}
                  className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary gentle-animation"
                >
                  <option value="Anytime">Anytime</option>
                  <option value="Morning (9 AM - 12 PM)">Morning (9 AM - 12 PM)</option>
                  <option value="Afternoon (12 PM - 4 PM)">Afternoon (12 PM - 4 PM)</option>
                  <option value="Evening (4 PM - 7 PM)">Evening (4 PM - 7 PM)</option>
                </select>
              </div>
              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full text-primary-foreground py-6 text-base gap-2 rounded-xl font-semibold mt-2 hover:shadow-[0_0_20px_rgba(0,210,255,0.4)] hover:-translate-y-1 transition-all duration-300 active:scale-95 disabled:opacity-70" 
                style={{ background: 'var(--gradient-primary)' }}
              >
                {isSubmitting ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Send size={18} />
                )}
                {isSubmitting ? 'Sending Request...' : 'Get Free Counseling'}
              </Button>
            </form>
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

