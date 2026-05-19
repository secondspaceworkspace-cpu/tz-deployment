import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle, Loader2 } from 'lucide-react';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';

interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFaqs() {
      try {
        const q = query(collection(db, "faqs"));
        const querySnapshot = await getDocs(q);
        const fetchedFaqs = querySnapshot.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            question: data.question || '',
            answer: data.answer || '',
            order: typeof data.order === 'number' ? data.order : 0,
            published: data.published !== false,
            ...data
          };
        }) as FAQ[];
        
        // Filter published and sort by order
        const activeFaqs = fetchedFaqs
          .filter(faq => (faq as any).published !== false)
          .sort((a, b) => ((a as any).order || 0) - ((b as any).order || 0));

        setFaqs(activeFaqs);
      } catch (error) {
        console.error("Error fetching FAQs:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchFaqs();
  }, []);

  // Structured Data for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <section className="py-24 px-4 bg-background relative overflow-hidden" id="faq">
      {/* SEO Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>

      {/* Decorative background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden opacity-10">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-secondary/20 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-bold text-primary uppercase tracking-[0.2em] mb-4 bg-primary/10 px-6 py-1.5 rounded-full"
          >
            Common Questions
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[32px] sm:text-5xl font-heading font-bold mb-6 leading-tight"
          >
            Frequently Asked <span className="gradient-text">Questions</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Everything you need to know about our courses, certifications, and career-boosting internships.
          </motion.p>
        </div>

        <div className="space-y-4">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <Loader2 className="w-12 h-12 text-primary animate-spin" />
              <p className="text-muted-foreground animate-pulse font-medium">Fetching FAQs...</p>
            </div>
          ) : faqs.length === 0 ? (
            <div className="text-center py-12 bg-card/50 rounded-2xl border border-dashed border-primary/20">
              <p className="text-muted-foreground">No FAQs available yet.</p>
            </div>
          ) : (
            faqs.map((faq, index) => (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`rounded-2xl border transition-all duration-300 ${
                  openId === faq.id 
                    ? 'bg-card border-primary/20 shadow-lg shadow-primary/5' 
                    : 'bg-card/50 border-primary/5 hover:border-primary/10'
                }`}
              >
                <button
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left gap-4"
                >
                  <div className="flex items-center gap-4">
                    <div className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                      openId === faq.id ? 'bg-primary text-white' : 'bg-primary/5 text-primary'
                    }`}>
                      <HelpCircle size={18} />
                    </div>
                    <span className={`text-lg font-bold transition-colors ${
                      openId === faq.id ? 'text-foreground' : 'text-foreground/90'
                    }`}>
                      {faq.question}
                    </span>
                  </div>
                  <div className={`shrink-0 transition-transform duration-300 ${openId === faq.id ? 'rotate-180' : ''}`}>
                    {openId === faq.id ? (
                      <Minus className="text-primary" size={20} />
                    ) : (
                      <Plus className="text-muted-foreground" size={20} />
                    )}
                  </div>
                </button>

                <AnimatePresence>
                  {openId === faq.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-0 ml-12 text-muted-foreground leading-relaxed text-lg">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))
          )}
        </div>

        {/* Still have questions? */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-col items-center p-8 rounded-[32px] bg-primary/5 border border-primary/10 max-w-lg mx-auto">
            <h4 className="text-xl font-bold mb-2">Still have questions?</h4>
            <p className="text-muted-foreground mb-6">Can't find the answer you're looking for? Please chat with our friendly team.</p>
            <a 
              href="https://wa.me/918074128522" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:shadow-xl hover:shadow-primary/20 transition-all transform hover:-translate-y-1 active:scale-95"
            >
              Get in Touch
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

