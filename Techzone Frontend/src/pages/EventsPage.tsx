import { motion } from 'framer-motion';
import { Events } from '../components/Events';

export function EventsPage() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex-1"
    >
      <Events />
    </motion.main>
  );
}

