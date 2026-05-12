import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Download } from 'lucide-react';
import { db } from '@/lib/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { Course } from '../data/courses';
import { useState, useEffect } from 'react';

export function BrochurePage() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCourse() {
      if (!courseId) return;
      try {
        const courseDoc = await getDoc(doc(db, "courses", courseId));
        if (courseDoc.exists()) {
          setCourse({ ...courseDoc.data(), id: courseDoc.id } as Course);
        }
      } catch (error) {
        console.error("Error fetching course for brochure:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchCourse();
  }, [courseId]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
        <p className="text-muted-foreground animate-pulse font-medium">Loading brochure...</p>
      </div>
    );
  }

  if (!course || !course.brochureUrl) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Brochure Not Found</h2>
          <button 
            onClick={() => navigate(-1)}
            className="text-primary hover:underline flex items-center gap-2 mx-auto"
          >
            <ArrowLeft size={16} /> Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-background flex flex-col pt-20"
    >
      <div className="max-w-7xl mx-auto w-full px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4 border-b">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted transition-colors group text-sm font-semibold"
            title="Go Back to Course"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to Course</span>
          </button>
          <h1 className="text-xl md:text-2xl font-bold font-heading">{course.title} - Course Brochure</h1>
        </div>
        
        <a 
          href={course.brochureUrl} 
          download={`${course.title} Brochure.pdf`}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2 rounded-full font-bold hover:opacity-90 transition-all shadow-lg shadow-primary/20"
        >
          <Download size={18} /> Download PDF
        </a>
      </div>

      <div className="flex-1 w-full bg-muted/30 relative">
        <iframe 
          src={`${course.brochureUrl}#toolbar=0`} 
          className="w-full h-[calc(100vh-160px)] md:h-[calc(100vh-120px)] border-none"
          title={`${course.title} Brochure`}
        />
      </div>
    </motion.div>
  );
}

