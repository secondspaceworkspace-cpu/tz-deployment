import { motion } from 'framer-motion';
import { Contact } from '../components/Contact';

export function ContactPage() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex-1 pt-16 bg-background"
    >
      <Contact />
    </motion.main>
  );
}

