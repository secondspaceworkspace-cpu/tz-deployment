import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const photos = [
  {
    src: '/images/Demo class in Techzone Academy for girls GPT generated..png',
    title: 'Interactive Classrooms',
    desc: 'Engaged students learning in our modern IT training facilities.',
  },
  {
    src: '/images/Techzone team.jpeg',
    title: 'Real-World IT Projects with the team in Internship',
    desc: 'Work with the team in Internship and build real-world IT projects.',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Gallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="pt-8 md:pt-12 pb-16 md:pb-24 px-4 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block text-sm font-bold text-primary uppercase tracking-[0.2em] mb-4 bg-primary/10 px-6 py-1.5 rounded-full">Academy Life</span>
          <h2 className="text-[32px] sm:text-5xl font-heading font-bold mt-2 mb-4 leading-tight">
            Inside <span className="gradient-text">TechZone Academy</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Take a look at our professional learning environment where students master the skills of tomorrow.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* New Video Card */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="glass-card rounded-2xl overflow-hidden group hover:shadow-lg transition-all duration-300 lg:col-span-1"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-black">
              <video
                src="/images/TZ VIDEO.mp4"
                className="w-full h-full object-cover"
                autoPlay
                muted
                loop
                playsInline
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="font-heading font-semibold text-lg text-white leading-tight">Professional Classroom Experience with Expert Led Training</h3>
              </div>
            </div>
          </motion.div>

          {photos.map((photo, i) => (
            <motion.div
              key={i}
              custom={i + 1}
              variants={cardVariants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="glass-card rounded-2xl overflow-hidden group hover:shadow-lg transition-all duration-300"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="font-heading font-semibold text-lg text-white leading-tight">{photo.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}

          {/* New Counselling Video Card */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            custom={photos.length + 1}
            className="glass-card rounded-2xl overflow-hidden group hover:shadow-lg transition-all duration-300"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-black">
              <video
                src="/images/Counselling.mp4"
                className="w-full h-full object-cover"
                autoPlay
                muted
                loop
                playsInline
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="font-heading font-semibold text-lg text-white leading-tight">Personalized Career Counselling</h3>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
