import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { useEnroll } from '@/contexts/EnrollContext';

const logos = [
  {
    name: 'IBM',
    url: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg',
    link: 'https://www.ibm.com/training/certification',
  },
  {
    name: 'Google',
    url: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
    link: 'https://grow.google/certificates/',
  },
  {
    name: 'Accenture',
    url: 'https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg',
    link: 'https://www.accenture.com/us-en/about/company-index',
  },
  {
    name: 'Stanford Online',
    url: '/images/Stanford Online Logo.png',
    link: 'https://online.stanford.edu/',
  },
];


export function CertificationSection() {
  const { openModal } = useEnroll();

  return (
    <section className="pt-10 md:pt-16 pb-10 md:pb-12 px-4 bg-muted/30 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -ml-48 -mb-48" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-bold text-primary uppercase tracking-[0.2em] mb-4 bg-primary/10 px-6 py-1.5 rounded-full"
          >
            Elite Certifications
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-heading font-bold mb-6"
          >
            Get Certified by the <span className="text-primary">World's Top</span> Tech Companies
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto"
          >
            During your internship at TechZone, we guide you through preparing for and obtaining globally recognized certifications.
          </motion.p>
        </div>

        {/* Logo Row */}
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 mb-20">
          {logos.map((logo, index) => (
            <motion.a
              key={logo.name}
              href={logo.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group flex flex-col items-center gap-4 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-24 h-24 md:w-32 md:h-32 flex items-center justify-center p-6 bg-white/50 backdrop-blur-sm rounded-3xl border border-primary/10 shadow-lg group-hover:shadow-primary/20 group-hover:border-primary/30 transition-all duration-300">
                <img
                  src={logo.url}
                  alt={`${logo.name} Logo`}
                  className="w-full h-full object-contain transition-all duration-500 group-hover:scale-110"
                />
              </div>
              <span className="text-xs font-bold text-muted-foreground group-hover:text-primary tracking-wider uppercase transition-colors">
                {logo.name}
              </span>
            </motion.a>
          ))}
        </div>

        {/* Stat & CTA Area */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden p-8 md:p-12 text-center"
        >
          <div className="absolute inset-0 bg-primary/5 backdrop-blur-md border border-primary/10" />
          <div className="relative z-10 flex flex-col items-center">
            <blockquote className="text-2xl md:text-3xl font-heading font-medium italic text-foreground max-w-4xl">
              “IBM and Google certified professionals are <span className="text-primary font-bold not-italic">60% more likely</span> to be shortlisted in top MNC interviews.”
            </blockquote>
            <p className="mt-8 text-lg md:text-xl text-muted-foreground/80 max-w-4xl mx-auto leading-relaxed font-medium">
              Transform your <span className="text-primary font-bold">Resume</span> and <span className="text-primary font-bold">LinkedIn profile</span> with elite certifications that make you the candidate <span className="text-primary font-bold">every recruiter wants to hire</span>. We <span className="text-foreground italic">guide you through every step</span>—from expert preparation to landing your <span className="text-primary font-bold">dream role</span>.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}