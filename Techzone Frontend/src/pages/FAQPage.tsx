import { FAQSection } from '@/components/FAQSection';
import { motion } from 'framer-motion';

export function FAQPage() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-heading font-bold mb-6"
          >
            How can we <span className="gradient-text">help you?</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Find answers to the most common questions about our training programs, 
            internships, and career support.
          </motion.p>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <FAQSection />

      {/* Contact Support */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-heading font-bold mb-4">Didn't find what you were looking for?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Our team is here to help! Reach out to us directly and we'll get back to you as soon as possible.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="/contact" 
              className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:shadow-xl hover:shadow-primary/20 transition-all"
            >
              Contact Support
            </a>
            <a 
              href="https://wa.me/918074128522" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-8 py-3 rounded-xl font-bold hover:shadow-xl hover:shadow-green-500/20 transition-all flex items-center gap-2"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
