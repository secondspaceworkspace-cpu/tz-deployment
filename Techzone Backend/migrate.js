import { initializeApp } from 'firebase/app';
import { getFirestore, collection, doc, setDoc } from 'firebase/firestore';

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCTGA7je9lc-IkSIXkYRZZ3dhMDwV9GZNA",
  authDomain: "techzone-webapp.firebaseapp.com",
  projectId: "techzone-webapp",
  storageBucket: "techzone-webapp.firebasestorage.app",
  messagingSenderId: "596694782325",
  appId: "1:596694782325:web:56d4c06b0a1dcebde5c33c",
  measurementId: "G-EWW50PNR78"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Data from events.ts (with upcoming events)
const eventsData = [
  {
    id: 'demo-class-may-23-2026',
    title: 'Demo Class: Data Science, Analytics & AIML with Gen AI',
    description: 'Join our comprehensive demo class covering Data Science, Data Analytics, and AI/ML — all powered by Generative AI. Experience our industry-standard curriculum and learn about live projects and internship opportunities.',
    date: '2026-05-23',
    time: '5:00 PM IST',
    location: 'Second Floor, Synosoft Building, Beside Chicha\'s Restaurant, Lakdikapul, Hyd.',
    image: '/images/AI workshop 23 May.jpeg',
    type: 'upcoming',
    registrationLink: '/contact',
    featured: true
  },
  {
    id: 'ai-summit-2026',
    title: 'AI Summit 2026 — Future of Generative AI',
    description: 'A full-day industry summit exploring the latest breakthroughs in Generative AI, large language models, and AI-driven product development. Featuring keynotes from industry leaders and live demos.',
    date: '2026-07-20',
    time: '9:00 AM – 5:00 PM IST',
    location: 'Hyderabad',
    image: '',
    type: 'upcoming',
    registrationLink: '/contact'
  },
  {
    id: 'data-science-bootcamp-2026',
    title: 'Data Science Weekend Bootcamp',
    description: 'An intensive two-day hands-on bootcamp covering Python, Pandas, machine learning fundamentals, and model deployment. Ideal for beginners looking to fast-track their data career.',
    date: '2026-08-09',
    time: '9:00 AM – 4:00 PM IST',
    location: 'Hyderabad',
    image: '',
    type: 'upcoming',
    registrationLink: '/contact'
  },
  {
    id: 'digital-marketing-webinar-2026',
    title: 'Digital Marketing with AI — Free Webinar',
    description: 'Join our free online webinar to discover how AI tools are reshaping digital marketing — from SEO automation to AI-generated ad creatives and social media analytics.',
    date: '2026-08-22',
    time: '6:00 PM – 7:30 PM IST',
    location: 'Online',
    image: '',
    type: 'upcoming',
    registrationLink: '/contact'
  },
  {
    id: 'manuu-seminar-2026',
    title: 'Seminar: Exploring Opportunities in AI, Data Science and Big Data',
    description: 'TechZone Academy conducted a successful seminar at MANUU, Gachibowli, exploring the future of AI, Data Science, and Big Data with aspiring engineers. Our experts shared insights on career paths and industry trends.',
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
    recapLink: 'recap-modal'
  },
  {
    id: 'media-plus-workshop-2026',
    title: 'AI Workshop at Media Plus Auditorium',
    description: 'An intensive AI workshop held at Media Plus Auditorium, focusing on the practical applications of Artificial Intelligence, generative AI breakthroughs, and personalized career counselling for students.',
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
    recapLink: 'recap-modal'
  }
];

// Function to migrate
async function migrate() {
  console.log("🚀 Starting migration to Firestore...");

  for (const event of eventsData) {
    try {
      await setDoc(doc(db, "events", event.id), event);
      console.log(`✅ Event migrated: ${event.title}`);
    } catch (e) {
      console.error(`❌ Error migrating event ${event.id}:`, e);
    }
  }

  console.log("\n🎉 Migration completed!");
  process.exit();
}

migrate();