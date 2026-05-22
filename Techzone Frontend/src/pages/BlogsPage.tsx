import { motion, Variants } from 'framer-motion';
import { ArrowRight, Clock, Calendar, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot, Timestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date?: string;
  createdAt?: Timestamp | null;
  readTime: string;
  category: string;
  image: string;
  content?: string;
  status?: string;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 15 }
  }
};

export function BlogsPage() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "blogs"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const blogsData: BlogPost[] = snapshot.docs.map(doc => {
        const data = doc.data();
        // Convert timestamp to string if date string is not provided
        let dateString = data.date || "Unknown Date";
        if (!data.date && data.createdAt) {
          dateString = data.createdAt.toDate().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
          });
        }

        return {
          id: doc.id,
          ...data,
          date: dateString,
        } as BlogPost;
      }).filter(blog => !blog.status || blog.status === 'published');
      setBlogs(blogsData);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching blogs: ", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex-1 pt-24 pb-20 bg-background min-h-screen relative overflow-hidden"
    >
      {/* Background ambient glowing elements */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-[var(--brand-blue)]/10 to-transparent pointer-events-none -z-10" />
      <div className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-[var(--accent-cyan)]/5 blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-[40%] right-[-10%] w-[30vw] h-[30vw] rounded-full bg-[var(--brand-blue)]/10 blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative min-h-[50vh]">
        
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16 relative"
        >
          <span className="inline-block text-sm font-bold text-primary uppercase tracking-[0.2em] mb-4 bg-primary/10 px-6 py-1.5 rounded-full">
            Our Perspectives
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
            TechZone <span className="gradient-text">Insights</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Stay ahead of the curve. Dive into our latest articles on software engineering, design patterns, and tech career growth.
          </p>
        </motion.div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-[var(--accent-cyan)] animate-spin mb-4" />
            <p className="text-muted-foreground">Loading insights...</p>
          </div>
        ) : blogs.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 glass-card rounded-3xl"
          >
            <h3 className="text-2xl font-bold mb-2">Check back soon!</h3>
            <p className="text-muted-foreground">We are preparing some amazing insights for you.</p>
          </motion.div>
        ) : (
          <>
            {/* Featured Post (First one) */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="mb-16"
            >
              {blogs.slice(0, 1).map((post) => (
                <motion.div 
                  key={post.id}
                  variants={itemVariants}
                  className="glass-card rounded-3xl overflow-hidden flex flex-col lg:flex-row group cursor-pointer relative"
                >
                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[var(--brand-blue)]/0 to-[var(--accent-cyan)]/0 group-hover:from-[var(--brand-blue)]/5 group-hover:to-[var(--accent-cyan)]/5 transition-all duration-500 z-0 pointer-events-none" />

                  <div className="w-full lg:w-1/2 h-[300px] lg:h-[450px] overflow-hidden z-10 relative">
                    <img 
                      src={post.image || "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"} 
                      alt={post.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-6 left-6 z-20">
                      <span className="px-4 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-white text-sm font-medium">
                        {post.category || "General"}
                      </span>
                    </div>
                  </div>
                  
                  <div className="w-full lg:w-1/2 p-8 md:p-12 flex flex-col justify-center z-10">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                      <div className="flex items-center gap-1.5">
                        <Calendar size={16} className="text-[var(--accent-cyan)]" />
                        <span>{post.date}</span>
                      </div>
                      <div className="w-1 h-1 rounded-full bg-border" />
                      <div className="flex items-center gap-1.5">
                        <Clock size={16} className="text-[var(--accent-cyan)]" />
                        <span>{post.readTime || "5 min read"}</span>
                      </div>
                    </div>
                    
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 group-hover:text-[var(--accent-cyan)] transition-colors duration-300">
                      {post.title}
                    </h2>
                    <p className="text-muted-foreground text-lg mb-8 line-clamp-3">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between mt-auto pt-6 border-t border-border/50">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[var(--brand-blue)] to-[var(--accent-cyan)] flex items-center justify-center text-white font-bold">
                          {post.author ? post.author.charAt(0) : "T"}
                        </div>
                        <span className="font-medium">{post.author || "TechZone Team"}</span>
                      </div>
                      
                      <span className="flex items-center gap-2 text-[var(--accent-cyan)] font-semibold group-hover:translate-x-2 transition-transform duration-300">
                        Read Article <ArrowRight size={18} />
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Regular Posts Grid */}
            {blogs.length > 1 && (
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {blogs.slice(1).map((post) => (
                  <motion.div
                    key={post.id}
                    variants={itemVariants}
                    className="glass-card rounded-2xl overflow-hidden flex flex-col group cursor-pointer"
                  >
                    <div className="h-56 overflow-hidden relative">
                      <img 
                        src={post.image || "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"} 
                        alt={post.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-4 left-4 z-10">
                        <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-white text-xs font-medium">
                          {post.category || "General"}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-6 flex flex-col flex-1 relative bg-card">
                      {/* Subtle inner hover glow */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[var(--brand-blue)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                      <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4 relative z-10">
                        <span className="flex items-center gap-1">
                          <Calendar size={14} className="text-[var(--accent-cyan)]" /> {post.date}
                        </span>
                        <div className="w-1 h-1 rounded-full bg-border" />
                        <span className="flex items-center gap-1">
                          <Clock size={14} className="text-[var(--accent-cyan)]" /> {post.readTime || "5 min read"}
                        </span>
                      </div>
                      
                      <h3 className="text-xl font-bold mb-3 group-hover:text-[var(--accent-cyan)] transition-colors duration-300 relative z-10">
                        {post.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-6 line-clamp-3 relative z-10 flex-1">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50 relative z-10">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[var(--brand-blue)] to-[var(--accent-cyan)] flex items-center justify-center text-white font-bold text-xs">
                            {post.author ? post.author.charAt(0) : "T"}
                          </div>
                          <span className="text-sm font-medium">{post.author || "TechZone Team"}</span>
                        </div>
                        
                        <ArrowRight size={20} className="text-[var(--accent-cyan)] opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </>
        )}
      </div>
    </motion.main>
  );
}
