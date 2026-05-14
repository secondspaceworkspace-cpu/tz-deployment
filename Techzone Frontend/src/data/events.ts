// ─────────────────────────────────────────────────────────────────────────────
// EVENTS DATA — Add / edit events here. No other code changes needed.
// ─────────────────────────────────────────────────────────────────────────────

export type EventType = 'upcoming' | 'past';

export interface TechEvent {
  id: string;
  title: string;
  description: string;
  date: string;          // ISO 8601, e.g. "2025-07-20"
  time: string;          // e.g. "10:00 AM – 1:00 PM IST"
  location: string;      // e.g. "Hyderabad" | "Online"
  image?: string;        // path relative to /public, or leave empty for gradient
  type: EventType;
  registrationLink?: string;  // upcoming events
  recapLink?: string;         // past events
  featured?: boolean;         // marks the hero featured card (upcoming only)
  gallery?: string[];         // optional photo gallery
  video?: string;           // optional recap video
}

export const events: TechEvent[] = [
  // ── UPCOMING ──────────────────────────────────────────────────────────────
  {
    id: 'demo-class-may-2026',
    title: 'Demo Class: Data Science, Analytics & AIML with Gen AI',
    description:
      'Join our comprehensive demo class covering Data Science, Data Analytics, and AI/ML — all powered by Generative AI. Experience our industry-standard curriculum and learn about live projects and internship opportunities.',
    date: '2026-05-16',
    time: '4:00 PM IST',
    location: 'Lakdikapul, Hyderabad (Beside Chicha\'s Restaurant)',
    image: '/images/Demo class update.jpeg',
    type: 'upcoming',
    registrationLink: '/contact',
    featured: true,
  },
  {
    id: 'ai-summit-2026',
    title: 'AI Summit 2026 — Future of Generative AI',
    description:
      'A full-day industry summit exploring the latest breakthroughs in Generative AI, large language models, and AI-driven product development. Featuring keynotes from industry leaders and live demos.',
    date: '2026-07-20',
    time: '9:00 AM – 5:00 PM IST',
    location: 'Hyderabad',
    image: '',
    type: 'upcoming',
    registrationLink: '/contact',
  },
  {
    id: 'data-science-bootcamp-2026',
    title: 'Data Science Weekend Bootcamp',
    description:
      'An intensive two-day hands-on bootcamp covering Python, Pandas, machine learning fundamentals, and model deployment. Ideal for beginners looking to fast-track their data career.',
    date: '2026-08-09',
    time: '9:00 AM – 4:00 PM IST',
    location: 'Hyderabad',
    image: '',
    type: 'upcoming',
    registrationLink: '/contact',
  },
  {
    id: 'digital-marketing-webinar-2026',
    title: 'Digital Marketing with AI — Free Webinar',
    description:
      'Join our free online webinar to discover how AI tools are reshaping digital marketing — from SEO automation to AI-generated ad creatives and social media analytics.',
    date: '2026-08-22',
    time: '6:00 PM – 7:30 PM IST',
    location: 'Online',
    image: '',
    type: 'upcoming',
    registrationLink: '/contact',
  },

  // ── PAST ──────────────────────────────────────────────────────────────────
  {
    id: 'manuu-seminar-2026',
    title: 'Seminar: Exploring Opportunities in AI, Data Science and Big Data',
    description:
      'TechZone Academy conducted a successful seminar at MANUU, Gachibowli, exploring the future of AI, Data Science, and Big Data with aspiring engineers. Our experts shared insights on career paths and industry trends.',
    date: '2023-06-15',
    time: '11:00 AM – 2:00 PM IST',
    location: 'MANUU, Gachibowli, Hyd',
    image: '/images/TechZone event in MANUU.webp',
    type: 'past',
    gallery: [
      '/images/TechZone event in MANUU.webp',
      '/images/TechZone event in MANUU 2.webp',
      '/images/TechZone event in MANUU 3.webp'
    ],
    video: '/images/TechZone event in MANUU video.mp4',
    recapLink: 'recap-modal',
  },
  {
    id: 'media-plus-workshop-2026',
    title: 'AI Workshop at Media Plus Auditorium',
    description:
      'An intensive AI workshop held at Media Plus Auditorium, focusing on the practical applications of Artificial Intelligence, generative AI breakthroughs, and personalized career counselling for students.',
    date: '2026-02-15',
    time: '10:00 AM – 1:00 PM IST',
    location: 'Media Plus Auditorium, Hyderabad',
    image: '/images/AI workshop at media plus auditorium.jpeg',
    type: 'past',
    gallery: [
      '/images/AI workshop at media plus auditorium.jpeg',
      '/images/AI workshop at media plus auditorium 2.jpeg',
      '/images/AI workshop at media plus auditorium 3.jpeg',
      '/images/AI workshop at media plus auditorium video 2.mp4',
      '/images/Counselling students after AI workshop at media plus auditorium.mp4'
    ],
    video: '/images/AI workshop at media plus auditorium video.mp4',
    recapLink: 'recap-modal',
  },
];
