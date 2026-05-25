import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Calendar, Loader2, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { BlogPost } from './BlogsPage';

export function BlogDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [blog, setBlog] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setError("No blog ID provided.");
      setLoading(false);
      return;
    }

    const fetchBlog = async () => {
      try {
        const docRef = doc(db, "blogs", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          let dateString = data.date || "Unknown Date";
          if (!data.date && data.createdAt) {
            dateString = data.createdAt.toDate().toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            });
          }

          setBlog({
            id: docSnap.id,
            ...data,
            date: dateString,
          } as BlogPost);
        } else {
          setError("Blog post not found.");
        }
      } catch (err) {
        console.error("Error fetching blog details: ", err);
        setError("Failed to fetch blog post.");
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  // Safe HTML/content formatting
  const renderContent = () => {
    if (!blog?.content) return <p className="text-muted-foreground italic">No content available for this article.</p>;

    // Check if the content seems to be HTML
    const isHtml = /<[a-z][\s\S]*>/i.test(blog.content);

    if (isHtml) {
      return (
        <div 
          className="prose prose-lg dark:prose-invert max-w-none text-foreground/90 space-y-6 blog-html-content"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />
      );
    }

    // Split by newlines and render paragraphs
    return blog.content.split('\n').map((para, index) => {
      const trimmed = para.trim();
      if (!trimmed) return null;
      return (
        <p key={index} className="text-lg md:text-xl text-foreground/80 leading-relaxed mb-6 font-normal">
          {trimmed}
        </p>
      );
    });
  };

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex-1 pt-28 pb-20 bg-background min-h-screen relative overflow-hidden"
    >
      {/* Background ambient glowing elements */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-[var(--brand-blue)]/10 to-transparent pointer-events-none -z-10" />
      <div className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-[var(--accent-cyan)]/5 blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-[40%] right-[-10%] w-[30vw] h-[30vw] rounded-full bg-[var(--brand-blue)]/10 blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 text-[var(--brand-blue)] font-semibold transition-colors group"
          >
            <ArrowLeft size={20} className="transform group-hover:-translate-x-1.5 transition-transform duration-300" />
            Back to Articles
          </Link>
        </motion.div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 min-h-[40vh]">
            <Loader2 className="w-12 h-12 text-[var(--accent-cyan)] animate-spin mb-4" />
            <p className="text-muted-foreground">Loading article...</p>
          </div>
        ) : error || !blog ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 glass-card rounded-3xl"
          >
            <h3 className="text-2xl font-bold mb-4 text-destructive">{error || "Blog post not found"}</h3>
            <p className="text-muted-foreground mb-6">The article you are looking for might have been removed or is temporarily unavailable.</p>
            <Link to="/blogs" className="btn-primary-hero inline-flex items-center justify-center">
              Browse Other Articles
            </Link>
          </motion.div>
        ) : (
          <article className="glass-card rounded-3xl overflow-hidden border border-white/10 p-6 md:p-12 relative">
            {/* Glowing top border */}
            <div className="absolute top-0 left-0 w-full h-[4px] bg-gradient-to-r from-[var(--brand-blue)] to-[var(--accent-cyan)]" />

            {/* Category Tag */}
            <div className="mb-6">
              <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[var(--brand-blue)] to-[var(--accent-cyan)] text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-black/10">
                {blog.category || "General"}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight text-[var(--brand-blue)] leading-tight">
              {blog.title}
            </h1>

            {/* Metadata Info */}
            <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm text-[var(--brand-blue)]/75 pb-8 mb-8 border-b border-border/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[var(--brand-blue)] to-[var(--accent-cyan)] flex items-center justify-center text-white font-bold">
                  {blog.author ? blog.author.charAt(0) : <User size={18} />}
                </div>
                <div>
                  <p className="font-semibold text-[var(--brand-blue)]">{blog.author || "Industry Contributor"}</p>
                  <p className="text-xs text-[var(--brand-blue)]/60">Author</p>
                </div>
              </div>
              
              <div className="hidden sm:block w-px h-8 bg-border" />

              <div className="flex items-center gap-1.5">
                <Calendar size={16} className="text-[var(--brand-blue)]/75" />
                <span>{blog.date}</span>
              </div>

              <div className="w-1.5 h-1.5 rounded-full bg-border" />

              <div className="flex items-center gap-1.5">
                <Clock size={16} className="text-[var(--brand-blue)]/75" />
                <span>{blog.readTime || "5 min read"}</span>
              </div>
            </div>

            {/* Featured Image */}
            {blog.image && (
              <div className="w-full h-[250px] md:h-[450px] rounded-2xl overflow-hidden mb-10 shadow-lg relative">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Article Content */}
            <div className="article-body text-[var(--brand-blue)]">
              {renderContent()}
            </div>
          </article>
        )}
      </div>
    </motion.main>
  );
}
