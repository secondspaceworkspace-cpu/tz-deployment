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
}

export const events: TechEvent[] = [
  // ── UPCOMING ──────────────────────────────────────────────────────────────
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
    featured: true,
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
    id: 'ai-summit-2025',
    title: 'AI Summit 2025 — Future of Generative AI',
    description:
      'Participants explored the latest breakthroughs in Generative AI and large language models. The summit featured keynotes from industry leaders, panel discussions, and live demos.',
    date: '2025-11-15',
    time: '9:00 AM – 5:00 PM IST',
    location: 'Hyderabad',
    image: '',
    type: 'past',
    recapLink: '#',
  },
  {
    id: 'gen-ai-workshop-2025',
    title: 'Generative AI Workshop — Prompt Engineering Masterclass',
    description:
      'Participants learned advanced prompt engineering techniques for ChatGPT, Claude, and Gemini, and built their first AI-powered automation project.',
    date: '2025-09-20',
    time: '10:00 AM – 2:00 PM IST',
    location: 'Hyderabad',
    image: '',
    type: 'past',
    recapLink: '#',
  },
  {
    id: 'placement-drive-2025',
    title: 'TechZone Placement Drive — 50+ Companies',
    description:
      'Our flagship annual placement drive connected over 300 students with 50+ top-tier tech and analytics companies. Placement rate exceeded 92% for participating graduates.',
    date: '2025-07-10',
    time: '9:00 AM – 6:00 PM IST',
    location: 'Hyderabad',
    image: '',
    type: 'past',
    recapLink: '#',
  },
  {
    id: 'open-day-2025',
    title: 'TechZone Open Day — Campus Tour & Demo Sessions',
    description:
      'Prospective students and parents explored our state-of-the-art labs, interacted with faculty, and attended live demo sessions on AI, data science, and cloud computing programs.',
    date: '2025-04-14',
    time: '10:00 AM – 3:00 PM IST',
    location: 'Lakdikapul Campus',
    image: '',
    type: 'past',
    recapLink: '#',
  },
  {
    id: 'hackathon-2024',
    title: 'TechZone AI Hackathon 2024',
    description:
      'A 24-hour hackathon where over 150 participants competed to build AI-powered solutions for real-world business problems. Prize pool of ₹1,00,000 distributed across top teams.',
    date: '2024-07-27',
    time: '9:00 AM – 9:00 AM IST (24 hrs)',
    location: 'Hyderabad',
    image: '',
    type: 'past',
    recapLink: '#',
  },
];
